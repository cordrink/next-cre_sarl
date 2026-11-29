"use client";

import { useState } from "react";
import { poles } from "@/lib/poles";
import { site } from "@/lib/site";

// Web3Forms : créer une clé gratuite sur https://web3forms.com avec l'e-mail de réception,
// puis la mettre dans .env.local : NEXT_PUBLIC_WEB3FORMS_KEY=xxxx (clé publique par conception).
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "ok" | "error";

const field = "w-full rounded-lg border border-black/10 bg-white px-4 py-3 outline-none focus:border-brand";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "Nouvelle demande depuis le site C.R.E SARL",
          ...Object.fromEntries(new FormData(form)),
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <p className="rounded-lg bg-accent/20 p-4 font-medium text-brand-dark">
        Merci ! Votre message a bien été envoyé. Nous vous recontactons très vite.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {/* anti-spam Web3Forms */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <input name="nom" required placeholder="Nom / Entreprise *" className={field} />
      <input name="telephone" type="tel" required placeholder="Téléphone *" className={field} />
      <input name="email" type="email" placeholder="E-mail" className={`${field} sm:col-span-2`} />
      <select name="domaine" defaultValue="" className={`${field} sm:col-span-2`}>
        <option value="" disabled>
          Domaine concerné
        </option>
        {poles.map((p) => (
          <option key={p.id}>{p.titre}</option>
        ))}
        <option>Autre</option>
      </select>
      <textarea name="message" required rows={5} placeholder="Décrivez votre projet *" className={`${field} sm:col-span-2`} />
      <button
        type="submit"
        disabled={status === "sending" || !ACCESS_KEY}
        className="rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-60 sm:col-span-2"
      >
        {status === "sending" ? "Envoi…" : "Envoyer ma demande"}
      </button>
      {(status === "error" || !ACCESS_KEY) && (
        <p className="text-sm text-red-700 sm:col-span-2">
          {ACCESS_KEY ? "L'envoi a échoué." : "Formulaire pas encore configuré."} Écrivez-nous à{" "}
          <a href={`mailto:${site.email}`} className="underline">
            {site.email}
          </a>{" "}
          ou sur WhatsApp.
        </p>
      )}
    </form>
  );
}
