import { type NextRequest, NextResponse } from "next/server";
import { getProjectsFromDb } from "@/lib/projects";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawCategory = searchParams.get("category")?.trim();
  const rawFeatured = searchParams.get("featured")?.trim().toLowerCase();

  let featured: boolean | undefined;
  if (rawFeatured !== undefined && rawFeatured !== "") {
    if (rawFeatured === "true") {
      featured = true;
    } else if (rawFeatured === "false") {
      featured = false;
    } else {
      return NextResponse.json(
        { error: "Invalid 'featured' query parameter. Expected 'true' or 'false'." },
        { status: 400 }
      );
    }
  }

  const category = rawCategory && rawCategory.length > 0 ? rawCategory : undefined;

  try {
    const items = await getProjectsFromDb({ category, featured });
    return NextResponse.json({ projects: items }, { status: 200 });
  } catch (error) {
    console.error("Error fetching projects from database:", error);
    return NextResponse.json(
      { error: "Failed to load projects from database." },
      { status: 500 }
    );
  }
}
