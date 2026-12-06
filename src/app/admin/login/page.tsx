"use client";
import { useActionState } from "react";
import { login } from "../actions";
import Butterfly from "@/components/Butterfly";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <main className="admin-login">
      <form action={action} className="admin-login-card">
        <Butterfly size={64} speed={5} />
        <h1>
          Le Papillon Blanc <em>· Admin</em>
        </h1>
        <label className="a-field">
          <span>Mot de passe</span>
          <input name="password" type="password" required autoFocus autoComplete="current-password" />
        </label>
        {state?.error && <p className="a-error">{state.error}</p>}
        <button className="a-btn a-btn-primary" disabled={pending}>
          {pending ? "Connexion…" : "Se connecter"}
        </button>
        <a href="/" className="a-link">
          ← Retour au site
        </a>
      </form>
    </main>
  );
}
