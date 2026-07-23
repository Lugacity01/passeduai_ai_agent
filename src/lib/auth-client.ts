import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // Dynamically resolve baseline URI on frontend or fall back to configuration
  baseURL: typeof window !== 'undefined' ? window.location.origin : process.env.BETTER_AUTH_URL || 'http://localhost:3000',
});

export const { useSession, signIn, signOut } = authClient;
