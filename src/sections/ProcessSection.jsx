import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import Container from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import SectionHeader from '../components/ui/SectionHeader';
import { processSteps } from '../data/process';

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative scroll-mt-20 overflow-hidden border-y border-forest-ink/10 bg-studio-light py-16 text-forest-ink sm:py-20 lg:py-28"
    >
      <Container>
        <SectionHeader
          id="process-heading"
          tone="dark"
          eyebrow="Production & Quality Assurance"
          title="9-Stage Production & QC Workflow"
          description="From raw material selection at Indonesian sources to final container loading, every batch moves through nine documented production and inspection stages."
        />

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-forest-ink/15 bg-forest-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => {
            const stepNumber = String(step.step).padStart(2, '0');
            const isCritical = Boolean(step.critical);

            return (
              <article
                key={step.step}
                aria-label={`Step ${stepNumber}: ${step.title}`}
                className={`flex flex-col p-6 ${
                  isCritical ? 'bg-forest-deep text-white' : 'bg-[#FAFAF7] text-forest-ink'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs tabular-nums tracking-[0.2em] ${
                      isCritical ? 'text-frame-strong' : 'text-forest-ink/70'
                    }`}
                  >
                    {stepNumber}
                  </span>
                  {isCritical && (
                    <Badge tone="accent" className="tracking-[0.14em]">
                      Critical Control Point
                    </Badge>
                  )}
                </div>

                <h3
                  className={`mt-4 font-display text-2xl font-semibold uppercase leading-[0.95] tracking-wide ${
                    isCritical ? 'text-white' : 'text-forest-ink'
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isCritical ? 'text-sage' : 'text-forest-ink/80'
                  }`}
                >
                  {step.description}
                </p>

                {isCritical && step.labTests && (
                  <div className="mt-5 border-t border-white/15 pt-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-frame-strong">
                      Laboratory Tests
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-wider text-offwhite">
                      {step.labTests.map((test) => (
                        <li key={test} className="flex items-center gap-2">
                          <CheckCircle2
                            size={12}
                            className="shrink-0 text-frame-strong"
                            aria-hidden="true"
                          />
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
