import { z } from "zod";
import { gstinProblem, STATES } from "./gst";

const text = (max: number) => z.string().trim().max(max, `Use at most ${max} characters.`);
const required = (max: number, message: string) => text(max).min(1, message);
const upper = (max: number) => text(max).transform((v) => v.toUpperCase().replace(/\s/g, ""));

const SIGNATURES: Record<string, (b: Buffer) => boolean> = {
  png: (b) => b.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex")),
  jpeg: (b) => b.subarray(0, 3).equals(Buffer.from("ffd8ff", "hex")),
  webp: (b) => b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP",
};
export const MAX_LOGO_BYTES = 200_000;

function logoIsValid(v: string) {
  if (v === "") return true;
  const m = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(v);
  if (!m) return false;
  const bytes = Buffer.from(m[2]!, "base64");
  return bytes.length <= MAX_LOGO_BYTES && SIGNATURES[m[1]!]!(bytes);
}

export const businessSchema = z
  .object({
    name: required(120, "Enter the shop name."),
    address: required(300, "Enter the address."),
    city: required(80, "Enter the city."),
    pincode: z.string().trim().regex(/^[1-9]\d{5}$/, "Enter a 6-digit PIN code."),
    stateCode: z.string().refine((v) => Object.hasOwn(STATES, v), "Choose a state."),
    phone: z.string().trim().regex(/^\+?[\d\s-]{8,16}$/, "Enter a valid phone number."),
    email: z.union([z.literal(""), z.email("Enter a valid email address.").max(200)]),
    registrationType: z.enum(["regular", "composition", "unregistered"], "Choose a GST registration type."),
    gstin: upper(20),
    bankName: text(100),
    bankAccountName: text(120),
    bankAccountNumber: z.string().trim().regex(/^(\d{6,20})?$/, "Enter digits only."),
    bankIfsc: upper(20).pipe(z.string().regex(/^([A-Z]{4}0[A-Z0-9]{6})?$/, "Enter an 11-character IFSC.")),
    logo: z.string().refine(logoIsValid, "Use a PNG, JPEG or WebP image up to 200 KB."),
    /** The version being edited. 0 means the shop is not set up yet. */
    version: z.int().min(0),
  })
  .superRefine((v, ctx) => {
    const problem =
      v.registrationType === "unregistered"
        ? v.gstin && "Leave this empty for an unregistered shop."
        : gstinProblem(v.gstin, v.stateCode);
    if (problem) ctx.addIssue({ code: "custom", path: ["gstin"], message: problem });
  });

export type BusinessInput = z.input<typeof businessSchema>;

export const counterSchema = z.object({ name: required(40, "Enter a counter name.") });
export const counterChangeSchema = z
  .object({ name: required(40, "Enter a counter name."), active: z.boolean() })
  .partial()
  .refine((v) => Object.keys(v).length > 0, "Nothing to change.");
