import { handleEnquiry } from "@/lib/intake";
import { corporateEnquirySchema, generalEnquirySchema } from "@/lib/validation/enquiries";

/** POST /api/enquiries — general contact and corporate services enquiries. */
export async function POST(request: Request) {
  return handleEnquiry(request, (body) => {
    if (body.kind === "corporate") return { type: "corporate", schema: corporateEnquirySchema };
    if (body.kind === "general" || body.kind === undefined) return { type: "general", schema: generalEnquirySchema };
    return null;
  });
}
