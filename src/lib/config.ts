import { z } from "zod";

const optional = z.string().trim().default("");
const password = z.string().min(12, "must have at least 12 characters");

const publicSchema = z.object({
  SOURCE_URL: z.url({ protocol: /^https?$/ }).default("https://github.com/babandeepsingh/retail-plus"),
  DEMO_MODE: z.enum(["true", "false"]).default("false").transform((v) => v === "true"),
  CONTACT_EMAIL: z.union([z.literal(""), z.email()]).default(""),
});

const schema = z
  .object({
    DATABASE_URL: z.string().regex(/^postgres(ql)?:\/\//, "must be a postgresql:// address"),
    AUTH_SECRET: z.string().min(32, "must have at least 32 characters"),
    OWNER_USERNAME: z.string().trim().min(1, "is missing"),
    OWNER_PASSWORD: password,
    VIEWER_USERNAME: optional,
    VIEWER_PASSWORD: z.union([z.literal(""), password]).default(""),
    APP_URL: z.url({ protocol: /^https?$/ }),
  })
  .superRefine((v, ctx) => {
    if (!v.VIEWER_USERNAME !== !v.VIEWER_PASSWORD)
      ctx.addIssue({ code: "custom", path: ["VIEWER_USERNAME"], message: "and VIEWER_PASSWORD must be set together" });
    if (v.VIEWER_USERNAME && v.VIEWER_USERNAME === v.OWNER_USERNAME)
      ctx.addIssue({ code: "custom", path: ["VIEWER_USERNAME"], message: "must differ from OWNER_USERNAME" });
  });

export type Config = z.infer<typeof schema>;

/** Names the settings that are wrong. It never carries their values. */
export class ConfigError extends Error {}

function parse<T>(s: z.ZodType<T>): T {
  // An empty setting in a hosting dashboard means "not set".
  const env = Object.fromEntries(Object.entries(process.env).filter(([, v]) => v !== ""));
  const r = s.safeParse(env);
  if (r.success) return r.data;
  const problems = r.error.issues.map((i) => {
    const name = i.path.join(".");
    return env[name] === undefined && i.code !== "custom" ? `${name} is missing` : `${name} ${i.message}`;
  });
  throw new ConfigError(`Check these settings: ${problems.join("; ")}`);
}

export const getConfig = (): Config => parse(schema);
export const getPublicConfig = () => parse(publicSchema);
