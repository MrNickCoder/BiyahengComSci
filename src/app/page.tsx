import { JourneyExplorer } from "@/components/journey/JourneyExplorer";
import { postRepository } from "@/services/githubPostRepository";

export default async function HomePage() {
  const posts = await postRepository.getAllPosts();

  return (
    <main className="relative z-10 mx-auto max-w-5xl space-y-12 px-4 pb-8 pt-8 sm:space-y-20 sm:px-6 sm:pt-12 lg:px-8">
      <JourneyExplorer posts={posts} />
    </main>
  );
}
