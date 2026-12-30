/** A number wa.me can open: digits only, with its country code. Empty when the number is missing or incomplete. */
export function whatsappDigits(phone: string | undefined): string {
  const digits = (phone ?? "").replace(/\D/g, "");
  return /^[1-9]\d{10,14}$/.test(digits) ? digits : "";
}
