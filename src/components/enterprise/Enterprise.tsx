import type { ReactNode } from "react";
import { AccessVisual, AuditVisual, ComplianceVisual, DeployVisual } from "./visuals";

const CELLS: { title: string; description: string; visual: ReactNode }[] = [
  {
    title: "Deploy anywhere",
    description: "Run CVAT on-prem, in your private cloud, or fully air-gapped.",
    visual: <DeployVisual />,
  },
  {
    title: "Control every account",
    description: "SSO and role-based access control across teams and projects.",
    visual: <AccessVisual />,
  },
  {
    title: "Audit everything",
    description: "Access logging and audit trails for every action.",
    visual: <AuditVisual />,
  },
  {
    title: "Compliant by default",
    description: "GDPR, CCPA, and EU AI Act compliant. Encrypted in transit and at rest.",
    visual: <ComplianceVisual />,
  },
];

export function Enterprise() {
  return (
    <section id="enterprise" aria-labelledby="enterprise-title" className="bg-white px-gutter py-[clamp(48px,8vh,88px)] text-surface">
      <div className="pb-8">
        <h2 id="enterprise-title" className="text-h2 text-balance">
          Built for enterprise scale and security
        </h2>
        <p className="mt-3 max-w-[52ch] text-[17px] leading-[1.5] text-surface/60">
          Deploy where your data lives, with the controls your security team requires.
        </p>
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        {CELLS.map((cell) => (
          <li key={cell.title} className="flex flex-col overflow-hidden rounded-2xl bg-[#f5f4f1]">
            <div className="flex h-[220px] items-center justify-center overflow-hidden pt-4 md:h-[240px]">{cell.visual}</div>
            <div className="px-6 pt-1 pb-6">
              <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{cell.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.55] text-surface/60">{cell.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
