import { createClient } from '@supabase/supabase-js'

// Public project address + publishable key (both are meant to be visible in the browser).
// Kept in code so the site doesn't depend on Vercel environment settings.
const supabaseUrl = 'https://mzbnqhzfnczqezmdosiq.supabase.co'
const supabaseAnonKey = 'sb_publishable_3H6n2ZdfiSORIj3QTqiKxw_ve1MtYys'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
