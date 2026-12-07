import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/lib/database.types";

export async function supabaseServer() {
  const jar = await cookies();
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => jar.getAll(),
        setAll(list) {
          try {
            list.forEach(({ name, value, options }) => jar.set(name, value, options));
          } catch {
            // Dipanggil dari Server Component: cookie disegarkan oleh proxy.ts
          }
        },
      },
    },
  );
}
