import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const cookies = request.cookies;
  const token = cookies.get("token");
  if (!token || token.value !== "123456") {
    return NextResponse.json(
      { code: 0, message: "Unauthorized" },
      { status: 401 },
    );
  }
  const response = NextResponse.next();
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export const config = {
  matcher: "/api/:path*",
};
