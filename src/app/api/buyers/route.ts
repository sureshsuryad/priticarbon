import { handleEnquiry } from "@/lib/intake";
import { buyerEnquirySchema } from "@/lib/validation/enquiries";

/** POST /api/buyers — carbon-credit buyer requirements. */
export async function POST(request: Request) {
  return handleEnquiry(request, () => ({ type: "buyer", schema: buyerEnquirySchema }));
}
