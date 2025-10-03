import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getAuth, clerkClient } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  // Try to parse JSON body from client (SyncUser sends full user payload)
  let body: any = null;
  try {
    body = await req.json();
  } catch (e) {
    // no body provided, we'll fall back to server-side fetch
  }

  let userId: string | undefined = body?.userId;
  let email: string | undefined = body?.email;
  let name: string | undefined = body?.name;
  let profileImage: string | undefined = body?.profileImageUrl || body?.profileImage;

  // If no userId from client, fall back to Clerk server session to fetch user
  if (!userId) {
    const auth = getAuth(req as any);
    userId = auth.userId as string | undefined;

    if (!userId) return NextResponse.json({ ok: false }, { status: 401 });

    try {
      const client = typeof clerkClient === "function" ? await (clerkClient as any)() : clerkClient;
      const user = await client.users.getUser(userId);

      email = email ?? (user.emailAddresses?.[0]?.emailAddress ?? "");
      name = name ?? (user.firstName || user.lastName ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() : user.username ?? undefined);
      profileImage = profileImage ?? (user.profileImageUrl ?? undefined);
    } catch (err) {
      return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
    }
  }

  if (!userId) return NextResponse.json({ ok: false }, { status: 401 });

  try {
    await prisma.user.upsert({
      where: { id: userId },
      update: {
        email: email || undefined,
        name: name || undefined,
        profileImage: profileImage || undefined,
      },
      create: {
        id: userId,
        email: email || "",
        name: name || undefined,
        profileImage: profileImage || undefined,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
