// [AO-CHANGE] 2025-06-07 - ContactForm UTF-8 + endurecimiento
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const content = `"use client";

// [AO-CHANGE] 2025-06-07 - Formulario endurecido: maxLength, honeypot, cooldown entre envios

import { CONTACT_FIELD_LIMITS } from "@/lib/security/contact";
import { useState, type FormEvent } from "react";

interface FormData {
  nombre: string;
  direccion: string;
  email: string;
  telefono: string;
  asunto: string;
  mensaje: string;
  _hp_website: string;
}

const initialForm: FormData = {
  nombre: "",
  direccion: "",
  email: "",
  telefono: "",
  asunto: "",
  mensaje: "",
  _hp_website: "",
};

const SUBMIT_COOLDOWN_MS = 30_000;

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [lastSubmitAt, setLastSubmitAt] = useState(0);

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormData, string>> = {};

    if (!form.nombre.trim()) nextErrors.nombre = "El nombre es obligatorio.";
    if (!form.direccion.trim()) nextErrors.direccion = "La direcci\u00f3n es obligatoria.";
    if (!form.email.trim()) {
      nextErrors.email = "El email es obligatorio.";
    } else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email)) {
      nextErrors.email = "Ingres\u00e1 un email v\u00e1lido.";
    }
    if (!form.telefono.trim()) nextErrors.telefono = "El tel\u00e9fono es obligatorio.";
    if (!form.asunto.trim()) nextErrors.asunto = "El asunto es obligatorio.";
    if (!form.mensaje.trim()) nextErrors.mensaje = "El mensaje es obligatorio.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApiError("");

    if (!validate()) {
      return;
    }

    if (form._hp_website.trim()) {
      setSubmitted(true);
      setForm(initialForm);
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt < SUBMIT_COOLDOWN_MS) {
      setApiError("Espera unos segundos antes de enviar otro mensaje.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !data.success) {
        throw new Error(data.error ?? "No se pudo enviar el mensaje.");
      }

      setSubmitted(true);
      setLastSubmitAt(Date.now());
      setForm(initialForm);
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "Error al enviar.");
    } finally {
      setLoading(false);
    }
  }

  function updateField(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  if (submitted) {
    return (
      <div
        className="rounded-lg border border-green-200 bg-green-50 px-6 py-8 text-center text-green-800"
        role="status"
      >
        <p className="text-lg font-semibold">\u00a1Gracias por tu mensaje!</p>
        <p className="mt-2 text-sm">Nos pondremos en contacto a la brevedad.</p>
        <button
          type="button"
          className="mt-4 text-sm font-medium text-amber-800 underline"
          onClick={() => setSubmitted(false)}
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="_hp_website">No completar</label>
        <input
          id="_hp_website"
          name="_hp_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form._hp_website}
          onChange={(event) => updateField("_hp_website", event.target.value)}
        />
      </div>

      {apiError && (
        <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {apiError}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="nombre"
          label="Nombre"
          value={form.nombre}
          error={errors.nombre}
          maxLength={CONTACT_FIELD_LIMITS.nombre}
          onChange={(value) => updateField("nombre", value)}
        />
        <Field
          id="direccion"
          label="Direcci\u00f3n"
          value={form.direccion}
          error={errors.direccion}
          maxLength={CONTACT_FIELD_LIMITS.direccion}
          onChange={(value) => updateField("direccion", value)}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={form.email}
          error={errors.email}
          maxLength={CONTACT_FIELD_LIMITS.email}
          onChange={(value) => updateField("email", value)}
        />
        <Field
          id="telefono"
          label="Tel\u00e9fono"
          type="tel"
          value={form.telefono}
          error={errors.telefono}
          maxLength={CONTACT_FIELD_LIMITS.telefono}
          onChange={(value) => updateField("telefono", value)}
        />
      </div>

      <Field
        id="asunto"
        label="Asunto"
        value={form.asunto}
        error={errors.asunto}
        maxLength={CONTACT_FIELD_LIMITS.asunto}
        onChange={(value) => updateField("asunto", value)}
      />

      <div>
        <label htmlFor="mensaje" className="mb-1 block text-sm font-medium text-stone-700">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          rows={5}
          maxLength={CONTACT_FIELD_LIMITS.mensaje}
          value={form.mensaje}
          onChange={(event) => updateField("mensaje", event.target.value)}
          className="w-full rounded-md border border-stone-300 px-3 py-2 text-stone-900 focus:border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700"
        />
        {errors.mensaje && <p className="mt-1 text-sm text-red-600">{errors.mensaje}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-amber-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {loading ? "Enviando..." : "Enviar"}
      </button>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  error?: string;
  type?: string;
  maxLength?: number;
  onChange: (value: string) => void;
}

function Field({ id, label, value, error, type = "text", maxLength, onChange }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-stone-700">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-md border border-stone-300 px-3 py-2 text-stone-900 focus:border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700"
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
`;

fs.writeFileSync(path.join(root, "components/contact/ContactForm.tsx"), content, {
  encoding: "utf8",
});
console.log("OK: components/contact/ContactForm.tsx");
