import { Building2, MapPin, Phone } from "lucide-react";
import { company } from "@/lib/site";

export const hasCompanyDetails = Boolean(company.phone || company.address.length || company.registrationNumber);

/** Renders whichever official company details are set in src/lib/site.ts. Renders nothing if none are set. */
export function CompanyDetails({ className = "" }: { className?: string }) {
  if (!hasCompanyDetails) return null;
  return (
    <ul className={`space-y-3 text-[15px] text-mist-300 ${className}`}>
      {company.phone && (
        <li className="flex items-start gap-3">
          <Phone className="mt-1 h-4 w-4 shrink-0 text-azure-300" aria-hidden="true" />
          <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="hover:text-white">
            {company.phone}
          </a>
        </li>
      )}
      {company.address.length > 0 && (
        <li className="flex items-start gap-3">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-azure-300" aria-hidden="true" />
          <address className="not-italic">
            {company.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </li>
      )}
      {company.registrationNumber && (
        <li className="flex items-start gap-3">
          <Building2 className="mt-1 h-4 w-4 shrink-0 text-azure-300" aria-hidden="true" />
          <span>
            Company No. {company.registrationNumber}
            {company.registeredIn && <> · Registered in {company.registeredIn}</>}
          </span>
        </li>
      )}
    </ul>
  );
}

/** One-line legal identity for footers and legal pages. */
export function legalIdentity(name: string): string {
  const parts = [name];
  if (company.registrationNumber)
    parts.push(
      `a company registered${company.registeredIn ? ` in ${company.registeredIn}` : ""} under company number ${company.registrationNumber}`,
    );
  if (company.address.length) parts.push(`with its registered office at ${company.address.join(", ")}`);
  return parts.join(", ");
}
