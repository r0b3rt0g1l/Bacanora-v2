"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const FIELD_CLASS =
  "w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text)] outline-none transition focus:border-[var(--color-guinda)] focus:ring-2 focus:ring-[var(--color-guinda)]/15";

const MODALIDADES = [
  "Correo electrónico",
  "Plataforma Nacional de Transparencia",
  "Atención presencial",
];

export function InformacionPublicaForm({ accessKey }) {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!accessKey) {
      setStatus("error");
      setErrorMessage("Servicio de envío no configurado. Contacta al administrador del portal.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", accessKey);
    formData.append("subject", "Solicitud de Información Pública — Bacanora");
    formData.append("from_name", "Unidad de Transparencia · Bacanora");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setStatus("success");
        event.currentTarget.reset();
      } else {
        setStatus("error");
        setErrorMessage(data.message || "No fue posible enviar la solicitud. Inténtalo de nuevo.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Error de conexión. Verifica tu acceso a internet e inténtalo de nuevo.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-[var(--color-guinda)]/20 bg-[var(--color-guinda)]/5 p-6">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-guinda)]" aria-hidden="true" />
        <div>
          <p className="font-display text-lg font-semibold text-[var(--color-guinda-deep)]">
            Solicitud recibida
          </p>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Tu solicitud de información pública ha sido recibida por la Unidad
            de Transparencia Municipal. Recibirás respuesta dentro de los
            plazos establecidos por la ley.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-guinda)] hover:underline"
          >
            Enviar otra solicitud
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="solicitante" className="mb-1.5 block text-sm font-semibold text-[var(--color-text)]">
            Nombre del solicitante *
          </label>
          <input id="solicitante" name="solicitante" type="text" required autoComplete="name" className={FIELD_CLASS} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[var(--color-text)]">
            Correo electrónico *
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={FIELD_CLASS} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="telefono" className="mb-1.5 block text-sm font-semibold text-[var(--color-text)]">
            Teléfono (opcional)
          </label>
          <input id="telefono" name="telefono" type="tel" autoComplete="tel" className={FIELD_CLASS} />
        </div>
        <div>
          <label htmlFor="modalidad" className="mb-1.5 block text-sm font-semibold text-[var(--color-text)]">
            Modalidad de respuesta *
          </label>
          <select id="modalidad" name="modalidad" required defaultValue="" className={FIELD_CLASS}>
            <option value="" disabled>
              Selecciona…
            </option>
            {MODALIDADES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="solicitud" className="mb-1.5 block text-sm font-semibold text-[var(--color-text)]">
          Descripción de la solicitud *
        </label>
        <textarea
          id="solicitud"
          name="solicitud"
          required
          rows={7}
          className={`${FIELD_CLASS} resize-y`}
          placeholder="Describe con claridad la información pública que solicitas. Incluye detalles que faciliten su localización."
        />
      </div>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

      {status === "error" && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <p className="text-sm text-red-700">{errorMessage}</p>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[var(--color-text-muted)]">
          Tus datos personales son tratados conforme al Aviso de Privacidad
          del H. Ayuntamiento de Bacanora.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-guinda)] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--color-guinda-deep)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "submitting" ? "Enviando…" : "Enviar solicitud"}
        </button>
      </div>
    </form>
  );
}

export default InformacionPublicaForm;
