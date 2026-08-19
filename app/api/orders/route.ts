export async function GET() {
  return Response.json({ orders: [] });
}
export async function POST(req: Request) {
  return Response.json({ created: true, body: await req.json() });
}
