import { db } from "@/config/db";
import { usersTable, SessionChatTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const user = await currentUser();

  const email = user?.primaryEmailAddress?.emailAddress;
  if (!email) {
    return NextResponse.json({ error: "User email not found" }, { status: 400 });
  }

  try {
    const dbUser = await db.select({
      id: usersTable.id,
      name: usersTable.name,
      email: usersTable.email,
       Credits: usersTable.Credits,
      
    }).from(usersTable)
      .where(eq(usersTable.email, email));

    if (dbUser.length === 0) {
      const result = await db.insert(usersTable).values({
        name: user?.fullName || "",
        email: email,
         Credits: 10,
      }).returning();

      return NextResponse.json(result[0]);
    }

    return NextResponse.json(dbUser[0]);
  } catch (e) {
    console.error("Error in POST /api/users:", e);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");
  const user = await currentUser();

  const result = await db.select().from(SessionChatTable)
    //@ts-ignore
     .where(eq(SessionChatTable.SessionId, sessionId));

  return NextResponse.json(result[0]);
}
