import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  if (!url) {
    return NextResponse.json({ size: null }, { status: 400 });
  }

  try {
    const response = await fetch(url, {
      method: "HEAD",
      next: { revalidate: 86400 }, // ২৪ ঘণ্টা ক্যাশ থাকবে
    });

    const contentLength = response.headers.get("content-length");
    if (!contentLength) {
      return NextResponse.json({ size: null });
    }

    const bytes = parseInt(contentLength, 10);
    const mb = (bytes / (1024 * 1024)).toFixed(1);

    return NextResponse.json({ size: `${mb} MB` });
  } catch {
    return NextResponse.json({ size: null });
  }
}
