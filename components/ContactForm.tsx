"use client";

import { useState } from "react";
import { poles } from "@/lib/poles";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Web3Forms : créer une clé gratuite sur https://web3forms.com avec l'e-mail de réception,
// puis la mettre dans .env.local : NEXT_PUBLIC_WEB3FORMS_KEY=xxxx (clé publique par conception).
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "ok" | "error";

const field = "h-11 bg-white px-3";
// select natif (pas de composant shadcn) aligné sur le style de <Input>
const select =
  "h-11 w-full rounded-lg border border-input bg-white px-3 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm";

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
      <div className="grid gap-2">
        <Label htmlFor="nom">Nom / Entreprise *</Label>
        <Input id="nom" name="nom" required className={field} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="telephone">Téléphone *</Label>
        <Input id="telephone" name="telephone" type="tel" required className={field} />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" className={field} />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="domaine">Domaine concerné</Label>
        <select id="domaine" name="domaine" defaultValue="" className={select}>
          <option value="" disabled>
            Choisir un domaine
          </option>
          {poles.map((p) => (
            <option key={p.id}>{p.titre}</option>
          ))}
          <option>Autre</option>
        </select>
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="message">Votre projet *</Label>
        <Textarea id="message" name="message" required rows={5} placeholder="Nature des travaux, lieu, délais…" className="min-h-32 bg-white px-3" />
      </div>
      <Button
        type="submit"
        disabled={status === "sending" || !ACCESS_KEY}
        className="h-11 rounded-full text-base font-semibold hover:bg-brand-dark sm:col-span-2"
      >
        {status === "sending" ? "Envoi…" : "Envoyer ma demande"}
      </Button>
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
