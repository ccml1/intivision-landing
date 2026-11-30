import Link from "next/link"
import type { ReactNode } from "react"
import { EMPRESA, LEGAL_ACTUALIZADO, legalCompleto } from "@/lib/sitio"

// Marco común de Privacidad y Términos: legible, sin animaciones, con el aviso de borrador mientras falten datos.
export function LegalPage({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b-2 border-foreground px-4 py-5 lg:px-8">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <Link href="/" className="font-mono text-sm font-bold tracking-[0.2em]">INTIVISION</Link>
          <Link href="/" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">← Volver</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
        {!legalCompleto && (
          <div role="note" className="mb-8 border-2 border-accent p-4 text-sm leading-6">
            <strong>Borrador.</strong> Faltan datos de la empresa y este texto debe revisarlo una persona con conocimiento legal antes de
            publicarse.
          </div>
        )}
        <h1 className="font-pixel text-4xl leading-tight">{titulo}</h1>
        <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">Última actualización: {LEGAL_ACTUALIZADO}</p>
        <div className="legal mt-10 space-y-8 text-sm leading-7 [&_h2]:mb-3 [&_h2]:font-pixel [&_h2]:text-xl [&_li]:ml-5 [&_li]:list-disc [&_a]:underline">
          {children}
        </div>
      </main>
      <footer className="border-t-2 border-foreground px-4 py-8 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-wrap gap-5 text-xs uppercase tracking-widest text-muted-foreground">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos</Link>
          <Link href="/#contacto">Contacto</Link>
          <span>{EMPRESA.razonSocial}</span>
        </div>
      </footer>
    </div>
  )
}
