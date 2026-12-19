JN STORE — Full Starter Package
================================

Included
- Responsive storefront based on the supplied blue/white gaming-store reference.
- Khmer / English language toggle.
- Game tiles: Roblox, Free Fire, Mobile Legends (PUBG removed).
- Disabled game appearance: grayscale image + Khmer text centered over the image; disabled tiles cannot be clicked.
- Admin login UI using Supabase Auth.
- Admin sections: accounts, game status, global image manager, settings.
- Account editor supports image URL and image upload.
- Supabase-ready database schema and storage bucket instructions.

IMPORTANT
This is a complete starter codebase, but it is NOT production-connected until you configure Supabase.
Do not publish with admin access unconfigured. Demo data and language selection use browser local storage until Supabase is configured.

Setup
1. Create a Supabase project.
2. Open SQL Editor and run supabase/schema.sql.
3. In Storage, create a PUBLIC bucket named: jn-store-images.
4. In Authentication, create the admin email/password user.
5. Copy that user's UUID. Insert it into the admin allowlist:
   insert into public.store_admins (user_id) values ('YOUR-AUTH-USER-UUID');
6. In Project Settings -> API, copy Project URL and anon/public key into config.js.
7. Configure Storage policies so only store_admins can upload/update/delete objects in jn-store-images.
8. Deploy the folder to your hosting provider (Render static site, Netlify, or GitHub Pages).

Current limitations to address in the next iteration
- Add strict storage policies and admin-only checks for all writes.
- Add multiple banner slides and editable ordering.
- Add account detail page / checkout flow only if requested.
- Seed the initial three games into Supabase after setup.
- Move public product reads to a server-side query if you want draft/hidden inventory workflows.

This package deliberately does not include a hardcoded admin password.


ADMIN LOGIN DETAILS (prepared)
- Username shown on the login screen: lang
- Supabase Auth email used behind the scenes: kl4476327@gmail.com
- Password: YOU create this yourself in Supabase Authentication.
- The username/email are placed in config.js. This does not create the Supabase user automatically.

After creating the Supabase Auth user:
1. Copy its Auth user UUID.
2. Run: insert into public.store_admins (user_id) values ('PASTE-UUID-HERE');
3. Set SUPABASE_URL and SUPABASE_ANON_KEY in config.js.
4. Do not put any password or service_role key in config.js.
