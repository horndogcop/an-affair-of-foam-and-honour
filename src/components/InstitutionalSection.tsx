import { ComponentType } from "react";

export interface InstitutionalCardItem {
  icon: ComponentType<{ className?: string }>;
  heading: string;
  body: string;
  footer: string;
}

interface InstitutionalSectionProps {
  eyebrowLeft: string;
  eyebrowRight: string;
  title: string;
  subtitle: string;
  items: InstitutionalCardItem[];
}

export function InstitutionalSection({
  eyebrowLeft,
  eyebrowRight,
  title,
  subtitle,
  items,
}: InstitutionalSectionProps) {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#2e2820]">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#a89d8d] font-sans mb-2">
          <span>{eyebrowLeft}</span>
          <span aria-hidden="true">·</span>
          <span>{eyebrowRight}</span>
        </div>
        <h2 className="text-3xl font-serif text-[#f3ece0] font-medium">{title}</h2>
        <p className="mt-2 text-sm font-serif italic text-[#c5baa7]">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map(({ icon: Icon, heading, body, footer }) => (
          <div
            key={heading}
            className="bg-[#181512] p-6 border border-[#2e2820] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#c5a059] font-sans font-semibold mb-3 pb-2 border-b border-[#26201a]">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{heading}</span>
              </div>
              <p className="font-serif text-[#d6cbbc] text-sm leading-relaxed">{body}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#26201a] text-[11px] font-mono text-[#786b59]">
              {footer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
