import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";

// Hanya dipakai di Server Action (pendaftaran). Kunci service role tidak boleh sampai ke browser.
export const supabaseAdmin = () =>
  createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
