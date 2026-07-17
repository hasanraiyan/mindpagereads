import { getAllBooks } from "@/lib/books";
import { SITE_CONFIG } from "@/lib/seo";

export async function GET() {
  const books = getAllBooks();

  const rssItemsXml = books
    .map((book) => {
      return `
    <item>
      <title><![CDATA[${book.title} - Book Summary]]></title>
      <link>${SITE_CONFIG.url}/books/${book.slug}</link>
      <guid>${SITE_CONFIG.url}/books/${book.slug}</guid>
      <pubDate>${new Date(book.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${book.summary}]]></description>
    </item>`;
    })
    .join("");

  const rssFeedXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${SITE_CONFIG.name}</title>
    <link>${SITE_CONFIG.url}</link>
    <description>${SITE_CONFIG.description}</description>
    <language>en-us</language>
    ${rssItemsXml}
  </channel>
</rss>`;

  return new Response(rssFeedXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
