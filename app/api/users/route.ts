import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function GET() {
  // returns every user, to anyone
  return Response.json(await prisma.user.findMany());
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.user.delete({ where: { id } });
  return Response.json({ ok: true });
}
