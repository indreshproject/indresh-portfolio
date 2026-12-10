import { NextResponse } from "next/server";
import { getPublishedBlogsFromDb, normalizeExternalBlogs } from "@/lib/blogs";

export async function GET() {
  const externalApiUrl = process.env.NEXT_PUBLIC_BLOG_API_URL?.trim();

  if (externalApiUrl) {
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(externalApiUrl);
    } catch {
      return NextResponse.json(
        { error: "Invalid NEXT_PUBLIC_BLOG_API_URL configuration." },
        { status: 500 }
      );
    }

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      return NextResponse.json(
        { error: "NEXT_PUBLIC_BLOG_API_URL must use http or https." },
        { status: 500 }
      );
    }

    try {
      const response = await fetch(parsedUrl.toString(), {
        headers: {
          Accept: "application/json",
        },
        next: { revalidate: 3600, tags: ["blogs"] },
      });

      if (!response.ok) {
        console.error(
          `External blog API request failed with status ${response.status} ${response.statusText}`
        );
        return NextResponse.json(
          { error: "Failed to fetch blogs from external API." },
          { status: 502 }
        );
      }

      const payload: unknown = await response.json();
      const posts = normalizeExternalBlogs(payload);

      return NextResponse.json(
        { blogs: posts, source: "external" },
        { status: 200 }
      );
    } catch (error) {
      console.error("Error fetching external blogs:", error);
      return NextResponse.json(
        { error: "Unable to load blogs from external API." },
        { status: 502 }
      );
    }
  }

  try {
    const posts = await getPublishedBlogsFromDb();
    return NextResponse.json(
      { blogs: posts, source: "database" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching blogs from database:", error);
    return NextResponse.json(
      { error: "Failed to load blogs from database." },
      { status: 500 }
    );
  }
}
