export interface PostMeta {
  slug: string;
  title: string;
  date: string; // ISO string
  summary: string;
  tags: string[];
}

export const posts: PostMeta[] = [
  {
    slug: "html-css-basics",
    title: "HTML & CSS Basics",
    date: "2025-11-01",
    summary: "Notes on basic document structure, semantic tags, and styling.",
    tags: ["HTML", "CSS"],
  },
  {
    slug: "forms-and-validation",
    title: "Forms and Validation",
    date: "2025-11-05",
    summary: "Key ideas from building form-no-js and form-with-js in CSE 134B.",
    tags: ["Forms", "Validation"],
  },
  {
    slug: "progressive-enhancement",
    title: "Progressive Enhancement",
    date: "2025-11-10",
    summary:
      "Why we always start with solid HTML/CSS before layering on JavaScript.",
    tags: ["Progressive Enhancement", "Accessibility"],
  },
];
