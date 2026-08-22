import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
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

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  });
}
