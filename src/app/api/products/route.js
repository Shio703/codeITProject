import { NextResponse } from "next/server";
import { getAllProductData } from "@/lib/utils/getProductData";

export async function GET(req) {
  // console.log("new req:", req);
  const searchParams = req.nextUrl.searchParams;
  const param = searchParams.get("category");

  const products = await getAllProductData(param);

  return NextResponse.json(products, {
    headers: { "Content-Type": "application/json" },
    status: 200,
  });
}

export async function POST(req) {
  // console.log(await req.json());
  return NextResponse.json(
    { message: "resource created", code: 201 },
    { status: 201 },
  );
}

export function DELETE(req) {
  return NextResponse.json({ message: "Resource Deleted" }, { status: 204 });
}

export function PUT(req) {
  return NextResponse.json({ message: "Resource Updated" });
}
