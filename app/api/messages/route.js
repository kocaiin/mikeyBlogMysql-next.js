import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";

// GET all messages
export async function GET() {
    try {
        const conn = await connectDB();
        const [rows] = await conn.query("SELECT * FROM messages ORDER BY created_at DESC");
        return NextResponse.json({ messages: rows });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

// POST add new message
export async function POST(request) {
    try {
        const { content } = await request.json();

        if (!content) {
            return NextResponse.json({ error: "Content required" }, { status: 400 });
        }

        const conn = await connectDB();
        await conn.query("INSERT INTO messages (content) VALUES (?)", [content]);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

// DELETE a message
export async function DELETE(request) {
    try {
        const id = request.nextUrl.searchParams.get("id");

        if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

        const conn = await connectDB();
        await conn.query("DELETE FROM messages WHERE id = ?", [id]);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
