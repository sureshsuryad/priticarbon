import { handleEnquiry } from "@/lib/intake";
import { projectEnquirySchema } from "@/lib/validation/enquiries";

/** POST /api/projects — project feasibility enquiries (with optional documents). */
export async function POST(request: Request) {
  return handleEnquiry(request, () => ({ type: "project", schema: projectEnquirySchema }), { allowFiles: true });
}
