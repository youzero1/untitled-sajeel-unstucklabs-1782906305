---
status: pending
title: Google OAuth App with Supabase
---

1. **Connect Supabase** — The user must click "Connect Supabase" to link their Supabase project. This provides the database and auth service needed for Google OAuth. No code can be written until this is done.

2. **Install Supabase client** — Add the `@supabase/supabase-js` package to `/app/package.json` as a dependency.

3. **Create Supabase client utility** — Create `/app/src/lib/supabase.ts` that initialises a Supabase client using environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

4. **Create shared auth types** — Create `/app/src/types/auth.ts` defining a `User` type that mirrors the Supabase user shape (id, email, avatar URL, full name).

5. **Create auth hook** — Create `/app/src/hooks/useAuth.ts` that:
   - Listens to Supabase auth state changes on mount.
   - Exposes the current `user`, a `loading` boolean, a `signInWithGoogle()` function, and a `signOut()` function.

6. **Create global styles** — Create `/app/src/styles/global.css` starting with `@import "tailwindcss";` and any base token overrides needed for the app's visual design.

7. **Update entry point** — Update `/app/src/main.tsx` to import the global CSS and render the root `App` component.

8. **Build the Login page** — Create `/app/src/pages/LoginPage.tsx` featuring:
   - A centered card with the app logo/title.
   - A "Continue with Google" button that calls `signInWithGoogle()`.
   - A loading spinner state while auth is in progress.

9. **Build the Dashboard page** — Create `/app/src/pages/DashboardPage.tsx` showing:
   - The signed-in user's avatar, name, and email pulled from the auth hook.
   - A "Sign out" button that calls `signOut()`.
   - A welcome message confirming successful login.

10. **Build the App shell with routing** — Update `/app/src/App.tsx` to:
    - Use the `useAuth` hook to determine auth state.
    - Show a full-screen loading spinner while session is being resolved.
    - Render `DashboardPage` when the user is signed in.
    - Render `LoginPage` when the user is not signed in.
    - No external router needed — simple conditional rendering.

11. **Configure Vite** — Update `/app/vite.config.ts` to ensure the `@tailwindcss/vite` plugin is present and the `@/` path alias points to `/app/src/`.

12. **Environment variable setup** — Add a `/app/.env.example` file documenting the required `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` variables so future developers know what to provide.
