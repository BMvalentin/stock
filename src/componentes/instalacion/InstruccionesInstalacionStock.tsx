export function InstruccionesInstalacionStock({
  plataforma,
}: {
  plataforma?: "iphone" | "android";
}) {
  return (
    <dl className="space-y-4 text-sm">
      {plataforma !== "iphone" && (
        <div>
          <dt className="font-medium text-zinc-900">Android</dt>
          <dd className="mt-1 leading-relaxed text-zinc-600">
            Abrí Stock en Chrome. En el menú ⋮, elegí «Instalar aplicación» o
            «Agregar a la pantalla principal».
          </dd>
        </div>
      )}
      {plataforma !== "android" && (
        <div>
          <dt className="font-medium text-zinc-900">iPhone y iPad</dt>
          <dd className="mt-1 leading-relaxed text-zinc-600">
            En Safari tocá Compartir y elegí «Agregar a inicio». Si aparece
            «Abrir como app web», activalo y tocá Agregar.
          </dd>
        </div>
      )}
    </dl>
  );
}
