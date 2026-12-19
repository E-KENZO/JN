JN STORE — PREMIUM UPDATE

ឯកសារក្នុង ZIP នេះសម្រាប់ធ្វើបច្ចុប្បន្នភាពលើ Repository ចាស់ E-KENZO/JN។
កុំបង្កើត Website ថ្មី និងកុំជំនួស config.js របស់អ្នក។

ឯកសារត្រូវ Upload/Replace ក្នុង GitHub repository:
1) index.html
2) styles.css
3) app.js

សំខាន់៖ មិនមាន config.js ក្នុង ZIP នេះដោយចេតនា។ រក្សា config.js បច្ចុប្បន្នរបស់អ្នកដដែល ព្រោះវាមាន Supabase URL និង Publishable/Anon Key ដែល Login កំពុងប្រើ។ កុំដាក់ Service Role Key ឬ Password ក្នុង config.js។

មុខងារថ្មី:
- Premium blue/cyan glow, card hover animation, animated emoji.
- Sparkle/light particles ធ្លាក់ពីលើចុះក្រោម; បិទដោយស្វ័យប្រវត្តិ ប្រសិនបើឧបករណ៍កំណត់ Reduce Motion.
- ប៊ូតុងទិញលើគណនីនីមួយៗ។
- បង្កើតលេខ Order តាម Supabase database ដោយលេខរៀងស្វ័យប្រវត្តិ ហើយបង្កើតសារទៅ Telegram @rbeab_serj។
- Menu ☰ បើកជា Side Menu មាន All Games, Orders និង Settings។
- Settings បើក submenu មាន Admin Login, Support (@rbeab_serj) និង Back to Home។
- All Games រំកិលទៅបញ្ជីហ្គេម; Orders រំកិលទៅផ្នែកគណនីដែលអាចចុចទិញបាន។
- Admin > Games អាច Upload រូបភាពថ្មីពីទូរស័ព្ទ ឬកុំព្យូទ័រសម្រាប់ Roblox, Free Fire និង Mobile Legends។
- Admin > Global Images នៅតែគ្រប់គ្រង Banner និង Logo។

ការកំណត់ Order (ត្រូវធ្វើម្តង):
1) បើក Supabase Project JN_store.
2) ចូល SQL Editor > New query.
3) បើកឯកសារ supabase/orders_migration.sql ក្នុង ZIP នេះ ហើយ Copy កូដទាំងអស់ទៅ SQL Editor.
4) ចុច Run។ កូដនេះបង្កើតតារាង Order និង function create_jn_order; វាមិនលុប accounts, games, admin users ឬរូបភាពទេ។
5) បន្ទាប់មក Replace index.html, styles.css, app.js ក្នុង GitHub repo E-KENZO/JN ហើយ Commit changes។
6) រង់ចាំ GitHub Pages update រួចសាកល្បងទិញគណនីមួយ។ លេខ Order ត្រូវបានបង្កើតក្នុង Supabase មុនបង្ហាញតំណ Telegram។

Telegram username ត្រូវបានកំណត់ជា rbeab_serj តាមសំណើ។ ប្រសិនបើចង់កែពេលក្រោយ អាចកែ cfg.TELEGRAM_USERNAME ក្នុង config.js ប៉ុន្តែមិនចាំបាច់សម្រាប់ការកំណត់បច្ចុប្បន្នទេ។

ចំណាំ៖ ប៊ូតុង Telegram នឹងបើក Chat ជាមួយ @rbeab_serj និងដាក់សារដែលមាន Order ID, ហ្គេម, ឈ្មោះគណនី និងតម្លៃជាស្រេច។ អតិថិជនត្រូវចុច Send ក្នុង Telegram ដើម្បីផ្ញើសារពិត។ វាមិនបញ្ជូនសារដោយស្វ័យប្រវត្តិពី Website ទេ។
