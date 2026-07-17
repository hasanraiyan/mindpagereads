import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Book, BookFrontmatter, CategoryInfo } from "@/types";

const booksDirectory = path.join(process.cwd(), "content/books");

export function getAllBooks(): Book[] {
  if (!fs.existsSync(booksDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(booksDirectory);
  const allBooks = fileNames
    .filter((fileName) => fileName.endsWith(".md") || fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx?$/, "");
      const fullPath = path.join(booksDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      const frontmatter = data as BookFrontmatter;

      return {
        slug,
        content,
        ...frontmatter,
      };
    });

  // Sort books by publication date descending
  return allBooks.sort((a, b) => {
    if (a.publishedAt < b.publishedAt) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getBookBySlug(slug: string): Book | null {
  try {
    const mdPath = path.join(booksDirectory, `${slug}.md`);
    const mdxPath = path.join(booksDirectory, `${slug}.mdx`);
    
    let fullPath = mdPath;
    if (!fs.existsSync(mdPath) && fs.existsSync(mdxPath)) {
      fullPath = mdxPath;
    }

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    const frontmatter = data as BookFrontmatter;

    return {
      slug,
      content,
      ...frontmatter,
    };
  } catch (error) {
    console.error(`Error reading book slug: ${slug}`, error);
    return null;
  }
}

export function getFeaturedBooks(): Book[] {
  const allBooks = getAllBooks();
  return allBooks.filter((book) => book.featured);
}

export function getBooksByCategory(categoryName: string): Book[] {
  const allBooks = getAllBooks();
  return allBooks.filter(
    (book) => book.category.toLowerCase().replace(/\s+/g, "-") === categoryName.toLowerCase()
  );
}

export function getAllCategories(): CategoryInfo[] {
  const books = getAllBooks();
  const categoryCounts = new Map<string, { count: number; originalName: string }>();

  books.forEach((book) => {
    const slug = book.category.toLowerCase().replace(/\s+/g, "-");
    const existing = categoryCounts.get(slug);
    if (existing) {
      existing.count += 1;
    } else {
      categoryCounts.set(slug, { count: 1, originalName: book.category });
    }
  });

  const categoryDescriptions: Record<string, { description: string; iconName: string }> = {
    "self-improvement": {
      description: "Actionable guides on building habits, mindset, and personal growth.",
      iconName: "Sparkles",
    },
    productivity: {
      description: "Master focus, time management, and deep work strategies.",
      iconName: "Zap",
    },
    finance: {
      description: "Understanding money, investing, building wealth, and psychology.",
      iconName: "TrendingUp",
    },
    "software-engineering": {
      description: "Clean architecture, coding principles, and technical excellence.",
      iconName: "Code",
    },
    psychology: {
      description: "Cognitive science, human behavior, decision making, and biases.",
      iconName: "Brain",
    },
    creativity: {
      description: "Strategies for sharing work, creative process, and output.",
      iconName: "Palette",
    },
  };

  const categories: CategoryInfo[] = [];

  categoryCounts.forEach((value, slug) => {
    const meta = categoryDescriptions[slug] || {
      description: `Collection of high-yield book summaries in ${value.originalName}.`,
      iconName: "BookOpen",
    };

    categories.push({
      name: value.originalName,
      slug,
      description: meta.description,
      iconName: meta.iconName,
      count: value.count,
    });
  });

  return categories;
}

export function getAllTags(): { tag: string; count: number }[] {
  const books = getAllBooks();
  const tagCounts = new Map<string, number>();

  books.forEach((book) => {
    book.tags.forEach((tag) => {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    });
  });

  return Array.from(tagCounts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}
