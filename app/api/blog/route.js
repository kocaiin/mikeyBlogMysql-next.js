import { connectDB } from "@/lib/config/db";
import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import fs from "fs";

// GET blogs 或 GET 单个 blog
export async function GET(request) {
    try {
        const conn = await connectDB();
        const blogId = request.nextUrl.searchParams.get("id");

        if (blogId) {
            const id = parseInt(blogId, 10);
            if (isNaN(id)) {
                return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
            }
            const [rows] = await conn.query(
                "SELECT * FROM blogs WHERE id = ?",
                [id]
            );

            if (rows.length === 0) {
                return NextResponse.json({ error: "Blog Not Found" }, { status: 404 });
            }

            return NextResponse.json(rows[0]);
        } else {
            const [rows] = await conn.query("SELECT * FROM blogs ORDER BY date DESC");
            return NextResponse.json({ blogs: rows });
        }
    } catch (error) {
        console.error("GET Error:", error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

// POST 添加博客
export async function POST(request) {
    try {
        const formData = await request.formData();
        const timestamp = Date.now();

        const image = formData.get("image");

        if (!image) {
            return NextResponse.json(
                { error: "No image uploaded" },
                { status: 400 }
            );
        }

        // 保存图片
        const bytes = await image.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const filePath = `./public/${timestamp}_${image.name}`;

        await writeFile(filePath, buffer);
        const imageUrl = `/${timestamp}_${image.name}`;

        // 收集字段
        const title = formData.get("title");
        const intro = formData.get("intro");
        const description = formData.get("description");
        const category = formData.get("category");
        const author = formData.get("author");
        const authorImg = formData.get("authorImg");

        // 插入数据库
        const conn = await connectDB();
        await conn.query(
            `INSERT INTO blogs (image, title, intro, description, category, author, authorImg)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [imageUrl, title, intro, description, category, author, authorImg]
        );

        return NextResponse.json(
            { success: true, msg: "Blog Added" },
            { status: 201 }
        );
    } catch (error) {
        console.error("POST Error:", error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

// DELETE 删除博客
export async function DELETE(request) {
    try {
        const idParam = request.nextUrl.searchParams.get("id");
        if (!idParam) {
            return NextResponse.json({ error: "Missing ID" }, { status: 400 });
        }

        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }

        const conn = await connectDB();

        // 先查图片路径
        const [rows] = await conn.query("SELECT image FROM blogs WHERE id = ?", [id]);
        if (rows.length === 0) {
            return NextResponse.json({ error: "Blog not found" }, { status: 404 });
        }

        const imagePath = `./public${rows[0].image}`;

        // 删除图片文件
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        // 删除数据库记录
        await conn.query("DELETE FROM blogs WHERE id = ?", [id]);

        return NextResponse.json({ msg: "Blog Deleted" });
    } catch (error) {
        console.error("DELETE Error:", error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
