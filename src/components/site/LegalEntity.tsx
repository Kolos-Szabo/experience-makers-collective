import { legal } from "@/data/site";
import { cn } from "@/lib/utils";

/** Declarația oficială: cine dezvoltă și implementează proiectul. */
export function LegalStatement({ className }: { className?: string }) {
  return <p className={className}>{legal.statement}</p>;
}

/** Datele de identificare ale asociației, afișate structurat. */
export function LegalEntityDetails({
  showIban = false,
  className,
}: {
  showIban?: boolean;
  className?: string;
}) {
  const rows: Array<[string, string]> = [
    ["Denumire", legal.name],
    ["CIF", legal.cif],
    ["Sediu social", legal.address],
    ["Nr. dosar înregistrare", legal.registrationFile],
  ];
  if (showIban) rows.push(["IBAN", legal.iban]);

  return (
    <dl className={cn("grid gap-4 text-sm", className)}>
      {rows.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="mt-1 font-medium wrap-break-word">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
