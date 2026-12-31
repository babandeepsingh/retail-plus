export type Result<T> = { ok: true; data: T } | { ok: false; error: string; fields: Record<string, string> };

/** Calls our API from the browser and always returns a message that can be shown. */
export async function send<T>(method: string, url: string, body?: unknown): Promise<Result<T>> {
  try {
    const res = await fetch(url, {
      method,
      headers: body === undefined ? undefined : { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (res.ok) return { ok: true, data: data as T };
    return { ok: false, error: data?.error ?? "Something went wrong. Please try again.", fields: data?.fields ?? {} };
  } catch {
    return { ok: false, error: "No connection. What you typed is still here. Try again when the internet is back.", fields: {} };
  }
}
