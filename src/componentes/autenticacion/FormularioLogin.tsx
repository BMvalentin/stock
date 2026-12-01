// El login lo gestiona Auth0 (Universal Login). La app solo enlaza a las rutas
// que monta el SDK en el proxy: /auth/login inicia el flujo.
export function FormularioLogin({
  googleHabilitado,
}: {
  googleHabilitado: boolean;
}) {
  return (
    <div className="grid gap-2.5">
      <a
        href="/auth/login"
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#284832] px-4 py-2 text-center text-sm font-medium text-white hover:bg-[#1f3928] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#284832]"
      >
        Iniciar sesión
      </a>

      {googleHabilitado ? (
        <a
          href="/auth/login?connection=google-oauth2"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-center text-sm font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#284832]"
        >
          Continuar con Google
        </a>
      ) : null}
    </div>
  );
}
