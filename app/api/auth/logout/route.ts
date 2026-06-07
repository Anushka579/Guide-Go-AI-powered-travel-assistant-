import { NextResponse } from "next/server";
import { signOutUser } from "@/lib/auth";

export async function POST() {
  try {
    const { error } = await signOutUser();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ message: "Logged out successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
