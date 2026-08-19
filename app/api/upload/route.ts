import { writeFile } from 'node:fs/promises';
import path from 'node:path';

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file') as File;
  const bytes = Buffer.from(await file.arrayBuffer());
  // local disk — gone on every redeploy, world-readable route
  await writeFile(path.join(process.cwd(), 'uploads', file.name), bytes);
  return Response.json({ url: `/uploads/${file.name}` });
}
