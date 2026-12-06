# Content guide

## Configure the source repository

Create a separate GitHub repository and add Markdown posts under the configured `CONTENT_REPO_PATH` (for example `posts/`). Configure `CONTENT_REPO_OWNER`, `CONTENT_REPO_NAME`, `CONTENT_REPO_BRANCH`, and `CONTENT_REPO_PATH` in `.env.local` or the Vercel project. All four values are required to select the remote repository. For a private repository, also set a read-only `GITHUB_TOKEN`. Public repositories need no token.

This project is configured for `MrNickCoder/BiyahengComSciContents`, branch `main`, folder `contents/`.

## Post format

Each `.md` file needs YAML frontmatter with these fields:

```yaml
---
title: "A useful post title"
slug: "a-useful-post-title"
milestone: 1st-year
date: 2025-09-15
summary: "A short preview shown on the journey card."
subjects:
  - CC101
tags:
  - Programming
  - Reflection
coverImage: images/project-preview.jpg
---

Markdown content goes here. **GFM** tables, task lists, and fenced code blocks are supported.
```

`subjects` is optional and accepts a list of strings. All subjects are shown as labels above the card title. If a post has no subjects, the first tag is used instead.

## Code blocks

Use a fenced block with an optional language name:

~~~md
```java
public static void main(String[] args) {
    System.out.println("Hello, World!");
}
```
~~~

The reader adds a language label and copy button automatically. Supported labels are presentation-only; JavaScript, TypeScript, Java, Python, C++, SQL, Bash, JSON, HTML, CSS, and plain text all work. Unlabelled fences use the `CODE` label.

## Mathematical equations

Inline equations use single dollar signs, and display equations use double dollar signs. The reader renders both with KaTeX:

~~~md
Sets: ($A \cup B$), the complement ($A^c$), and negation ($\neg P$).

$$
\frac{a}{b} = c
$$
~~~

KaTeX runs after raw HTML has been sanitized, so generated math markup is rendered without allowing unsanitized post HTML.

## Terminal output

Use a `terminal` fence to show a simulated terminal session. The block is display-only: commands are never executed by the website. Include prompts and output as plain text:

~~~md
```terminal
$ npm run build
> biyaheng-cs@1.0.0 build
> next build

✓ Compiled successfully
```
~~~

The `console` and `shellsession` fence labels render in the same terminal style.

## Mermaid diagrams

Use a `mermaid` fence and Mermaid diagram syntax. Diagrams render in the reader, and their theme follows the site’s light/dark setting:

~~~md
```mermaid
flowchart LR
  A[Write Markdown] --> B[Fetch from GitHub]
  B --> C[Render post]
```
~~~

Invalid Mermaid syntax displays an error and the original source so it can be corrected.

Allowed `milestone` values are `1st-year`, `2nd-year`, `3rd-year`, `4th-year`, `ojt`, and `reflection`. Use unique slugs and ISO-compatible dates. The OJT section supports any number of posts (include at least three to match the prototype).

## Images and safe rendering

Standard Markdown images work, as do HTML `<img src="...">` elements:

```md
![Project screenshot](https://raw.githubusercontent.com/owner/content/main/posts/images/project.png)
<img src="images/diagram.png" alt="System diagram">
```

Absolute HTTP(S) image URLs are supported. Relative paths resolve beside the Markdown file. Paths starting with `/` resolve from the root of the configured content repository. Images are rendered responsively using Next.js Image in unoptimized mode, since the source host is chosen by content authors at runtime. Raw HTML is parsed and then sanitized; unsafe image protocols are not rendered.

## No content repository configured

When all `CONTENT_REPO_*` variables are unset, the site starts normally with an empty journey and displays its empty-state messages. Configure all four variables to load posts from the separate GitHub content repository. A partial configuration is treated as an error so missing settings are not silently overlooked.
