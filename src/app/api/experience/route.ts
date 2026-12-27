import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Experience } from "@/models/Experience";

export async function GET() {
  try {
    await connectDB();
    const items = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json(items);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to load experience" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectDB();
    const created = await Experience.create(body);
    revalidatePath("/");
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create experience" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const { _id, ...updates } = await req.json();
    if (!_id) {
      return NextResponse.json({ error: "Experience _id is required" }, { status: 400 });
    }
    await connectDB();
    const updated = await Experience.findByIdAndUpdate(_id, updates, { new: true }).lean();
    revalidatePath("/");
    return NextResponse.json(updated);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update experience" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Experience id is required" }, { status: 400 });
    }
    await connectDB();
    await Experience.findByIdAndDelete(id);
    revalidatePath("/");
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete experience" }, { status: 500 });
  }
}