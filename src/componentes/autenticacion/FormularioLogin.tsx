// El login lo gestiona Auth0 (Universal Login). La app solo enlaza a las rutas
// que monta el SDK en el proxy: /auth/login inicia el flujo.
export function FormularioLogin({
  googleHabilitado,
}: {
  googleHabilitado: boolean;
}) {
  return (
    <div className="w-full max-w-sm space-y-6">
      <a
        href="/auth/login"
        className="block w-full rounded-md bg-zinc-900 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-zinc-800"
      >
        Ingresar
      </a>

      {googleHabilitado ? (
        <>
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="h-px flex-1 bg-zinc-200" />
            o
            <span className="h-px flex-1 bg-zinc-200" />
          </div>

          <a
            href="/auth/login?connection=google-oauth2"
            className="block w-full rounded-md border border-zinc-300 px-4 py-2 text-center text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
          >
            Continuar con Google
          </a>
        </>
      ) : null}
    </div>
  );
}
