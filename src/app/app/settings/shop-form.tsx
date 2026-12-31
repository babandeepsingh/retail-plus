"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { business } from "@/db/schema";
import { send } from "@/lib/send";

type Shop = typeof business.$inferSelect;
type Values = Omit<Shop, "id" | "updatedAt" | "registrationType"> & { registrationType: string };

const EMPTY: Values = {
  name: "", address: "", city: "", pincode: "", stateCode: "", phone: "", email: "", registrationType: "", gstin: "",
  bankName: "", bankAccountName: "", bankAccountNumber: "", bankIfsc: "", logo: "", version: 0,
};

export function ShopForm({ shop, states, readOnly }: { shop: Shop | null; states: [string, string][]; readOnly: boolean }) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(() =>
    shop ? (Object.fromEntries(Object.keys(EMPTY).map((k) => [k, shop[k as keyof Shop]])) as Values) : EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  function set(key: keyof Values, value: string) {
    setValues((v) => ({ ...v, [key]: value, ...(key === "registrationType" && value === "unregistered" ? { gstin: "" } : {}) }));
    setStatus(null);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus(null);
    const r = await send<Shop>("PUT", "/api/business", values);
    setBusy(false);
    if (r.ok) {
      setErrors({});
      setValues((v) => ({ ...v, version: r.data.version, gstin: r.data.gstin, bankIfsc: r.data.bankIfsc }));
      setStatus({ ok: true, text: "Saved." });
      router.refresh();
    } else {
      setErrors(r.fields);
      setStatus({ ok: false, text: r.error });
    }
  }

  function chooseLogo(file: File | undefined) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 200_000)
      return setErrors((e) => ({ ...e, logo: "Use a PNG, JPEG or WebP image up to 200 KB." }));
    const reader = new FileReader();
    reader.onload = () => {
      setErrors((e) => ({ ...e, logo: "" }));
      set("logo", String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  const wrap = (key: string, label: string, control: React.ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label className="mb-1 block text-sm font-medium" htmlFor={key}>{label}</label>
      {control}
      {errors[key] && <p className="mt-1 text-sm text-danger" id={`${key}-error`}>{errors[key]}</p>}
    </div>
  );
  const common = (key: keyof Values) => ({
    id: key, name: key, className: "field", value: String(values[key]), disabled: readOnly,
    "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${key}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(key, e.target.value),
  });
  const input = (key: keyof Values, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) =>
    wrap(key, label, <input {...common(key)} {...props} />);

  return (
    <form className="mt-6 space-y-4" onSubmit={save} noValidate>
      <fieldset className="card grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">Shop details</legend>
        <h2 className="text-lg font-semibold sm:col-span-2">Shop details</h2>
        {input("name", "Shop name", { autoComplete: "organization" })}
        {input("phone", "Phone", { type: "tel" })}
        {wrap("address", "Address", <textarea {...common("address")} rows={2} />, true)}
        {input("city", "City")}
        {input("pincode", "PIN code", { inputMode: "numeric", maxLength: 6 })}
        {wrap("stateCode", "State", (
          <select {...common("stateCode")}>
            <option value="">Choose a state</option>
            {states.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
          </select>
        ))}
        {input("email", "Email (optional)", { type: "email" })}
      </fieldset>
      <fieldset className="card grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">GST</legend>
        <h2 className="text-lg font-semibold sm:col-span-2">GST</h2>
        {wrap("registrationType", "Registration", (
          <select {...common("registrationType")}>
            <option value="">Choose one</option>
            <option value="regular">Regular</option>
            <option value="composition">Composition scheme</option>
            <option value="unregistered">Not registered</option>
          </select>
        ))}
        {values.registrationType !== "unregistered" && input("gstin", "GSTIN", { autoCapitalize: "characters", spellCheck: false })}
      </fieldset>
      <fieldset className="card grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">Bank account and logo</legend>
        <h2 className="text-lg font-semibold sm:col-span-2">Bank account and logo (optional)</h2>
        {input("bankName", "Bank")}
        {input("bankAccountName", "Account holder")}
        {input("bankAccountNumber", "Account number", { inputMode: "numeric" })}
        {input("bankIfsc", "IFSC", { autoCapitalize: "characters", spellCheck: false })}
        {wrap("logo", "Logo", (
          <div className="flex flex-wrap items-center gap-3">
            {values.logo && (
              // A data URL from the database, so the image optimiser has nothing to do.
              // eslint-disable-next-line @next/next/no-img-element
              <img className="h-16 max-w-40 rounded border border-line object-contain" src={values.logo} alt="Current logo" />
            )}
            {!readOnly && <input id="logo" type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => chooseLogo(e.target.files?.[0])} />}
            {!readOnly && values.logo && <button className="btn btn-plain" type="button" onClick={() => set("logo", "")}>Remove</button>}
            {readOnly && !values.logo && <span className="text-muted">None</span>}
          </div>
        ), true)}
      </fieldset>
      {!readOnly && (
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save shop details"}</button>
          <p role="status" className={status?.ok ? "text-brand" : "text-danger"}>{status?.text}</p>
        </div>
      )}
    </form>
  );
}
