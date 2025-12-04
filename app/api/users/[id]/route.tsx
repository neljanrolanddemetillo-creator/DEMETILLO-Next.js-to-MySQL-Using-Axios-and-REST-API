import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function DELETE(request, context) {
  try {
    const { id } = await context.params;

    const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);

    return NextResponse.json({ message: "User deleted" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, context) {
  try {
    const { id } = await context.params;
    const { name, email } = await request.json();

    await db.query(
      "UPDATE users SET name = ?, email = ? WHERE id = ?",
      [name, email, id]
    );

    return NextResponse.json({ message: "User updated" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
