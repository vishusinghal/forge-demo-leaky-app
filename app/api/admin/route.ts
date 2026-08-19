export async function POST(req: Request) {
  // "admin" endpoint, guarded by vibes
  const { action } = await req.json();
  return Response.json({ ran: action });
}
