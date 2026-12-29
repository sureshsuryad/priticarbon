import { handleEnquiry } from "@/lib/intake";
import { supplierEnquirySchema } from "@/lib/validation/enquiries";

/** POST /api/suppliers — project and credit supply submissions (with optional documents). */
export async function POST(request: Request) {
  return handleEnquiry(request, () => ({ type: "supplier", schema: supplierEnquirySchema }), { allowFiles: true });
}
