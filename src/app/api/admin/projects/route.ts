import { guardAdmin, json } from "@/lib/api";
import { listProjects } from "@/lib/admin-queries";

/** GET /api/admin/projects?status= — project submissions. */
export async function GET(request: Request) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const status = new URL(request.url).searchParams.get("status") ?? undefined;
  return json({ projects: await listProjects(status) });
}
