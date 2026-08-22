import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(request: Request, context: RouteContext) {
  const { slug } = await context.params;

  if (!/^[a-z0-9_-]+$/i.test(slug)) {
    return new Response("Template not found", { status: 404 });
  }

  let html: string;

  try {
    html = await readFile(join(process.cwd(), "public", "templates", slug, "guest.local.html"), "utf8");
  } catch {
    try {
      html = await readFile(join(process.cwd(), "public", "webgency-capture", "pages", "templates", `${slug}.html`), "utf8");
    } catch {
      return new Response("Template not found", { status: 404 });
    }
  }

  // Ensure WhatsApp/Twitter scrapers receive absolute HTTPS URL for og:image.jpg
  try {
    const url = new URL(request.url);
    const origin = url.origin;
    const ogImageAbsolute = `${origin}/og-image.jpg`;
    const ogUrlAbsolute = `${origin}/templates/${slug}`;
    
    html = html.replace(/content="\/og-image\.jpg"/g, `content="${ogImageAbsolute}"`);
    html = html.replace(/<meta property="og:url"[^>]*>/gi, '');
    html = html.replace('</head>', `  <meta property="og:url" content="${ogUrlAbsolute}" />\n  </head>`);
  } catch (e) {
    // fallback if URL parsing fails
  }

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  });
}