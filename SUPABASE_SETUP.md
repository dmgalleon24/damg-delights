# Supabase setup

The site remains a static app that can be hosted on GitHub Pages. Supabase provides the hosted database and authentication.

1. Create a Supabase project.
2. In **SQL Editor**, run [`supabase/schema.sql`](./supabase/schema.sql).
3. In **Authentication → Providers**, enable Email. Set the project **Site URL** to your deployed site URL (and add it under allowed redirect URLs). Create a user under **Authentication → Users**, or sign up through the app.
4. In **Project Settings → API**, copy the Project URL and the `anon`/publishable key (never use the `service_role` key in browser code).
5. Add those two public values to `supabase-config.js`:

   ```js
   window.DAMG_SUPABASE_CONFIG = {
     url: "https://your-project.supabase.co",
     anonKey: "your-anon-or-publishable-key"
   };
   ```

6. Publish the site and `supabase-config.js` together. Open the app, sign in, and use **Save Order to Database** in the cake builder or create records in the dashboard modules.

Row-level security is enabled on `app_records`. Each record is automatically scoped to its signed-in owner. Do not disable RLS or put a `service_role` secret in frontend files.

The current dashboard uses sample rows for its initial demo view. New records created in the app are saved remotely and can be loaded again after signing in.
