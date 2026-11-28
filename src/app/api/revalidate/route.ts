import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

function matchesSecret(supplied: string, expected: string): boolean {
  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);
  return expectedBuffer.length === suppliedBuffer.length && timingSafeEqual(expectedBuffer, suppliedBuffer);
}

async function isAuthorized(request: Request, secret: string): Promise<boolean> {
  const supplied = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "")
    ?? request.headers.get("x-revalidate-secret")
    ?? "";
  if (supplied && matchesSecret(supplied, secret)) return true;

  const signature = request.headers.get("x-hub-signature-256");
  if (!signature || !/^sha256=[a-f0-9]{64}$/i.test(signature)) return false;
  const body = await request.text();
  const expectedSignature = `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  return matchesSecret(signature, expectedSignature);
}

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Revalidation is not configured." }, { status: 500 });
  }
  if (!(await isAuthorized(request, secret))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  revalidateTag("github-content");
  revalidatePath("/");
  revalidatePath("/posts/[slug]", "page");
  return NextResponse.json({ revalidated: true, timestamp: new Date().toISOString() });
}
