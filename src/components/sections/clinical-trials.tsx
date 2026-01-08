import React from 'react';

const ClinicalTrials = () => {
  return (
    <section className="section-spacing bg-background px-4 md:px-20 lg:px-40">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h2 className="font-display text-[48px] leading-[1.1] text-primary mb-6">
            Validated by Sleep Science
          </h2>
          <p className="font-sans text-[16px] text-muted-foreground max-w-[600px] mx-auto text-balance leading-[1.6]">
            Conducted in a controlled sleep laboratory with a qualitative analysis across a 30-day use, 
            the subjects reported significant improvements in physiological recovery metrics.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-border rounded-lg overflow-hidden">
          {/* Stat 1: Sleep Latency */}
          <div className="p-12 flex flex-col items-center text-center md:border-r border-border">
            <span className="font-display text-[64px] leading-[1] text-primary mb-4 block">
              97%
            </span>
            <div className="flex flex-col gap-2">
              <span className="text-caps-mono text-muted-foreground uppercase text-[12px] tracking-[0.1em] font-medium">
                Latency Reduction
              </span>
              <p className="font-sans text-[14px] leading-[1.6] text-primary/80">
                of participants observed a visible reduction in sleep latency, falling asleep 15-20 minutes faster on average.
              </p>
            </div>
          </div>

          {/* Stat 2: REM Cycle */}
          <div className="p-12 flex flex-col items-center text-center md:border-r border-border border-t md:border-t-0 border-border">
            <span className="font-display text-[64px] leading-[1] text-primary mb-4 block">
              85%
            </span>
            <div className="flex flex-col gap-2">
              <span className="text-caps-mono text-muted-foreground uppercase text-[12px] tracking-[0.1em] font-medium">
                REM Optimization
              </span>
              <p className="font-sans text-[14px] leading-[1.6] text-primary/80">
                noticed an instant and lasting stabilization of their REM cycles, contributing to enhanced cognitive clarity.
              </p>
            </div>
          </div>

          {/* Stat 3: Deep Sleep */}
          <div className="p-12 flex flex-col items-center text-center border-t md:border-t-0 border-border">
            <span className="font-display text-[64px] leading-[1] text-primary mb-4 block">
              87%
            </span>
            <div className="flex flex-col gap-2">
              <span className="text-caps-mono text-muted-foreground uppercase text-[12px] tracking-[0.1em] font-medium">
                Restorative Depth
              </span>
              <p className="font-sans text-[14px] leading-[1.6] text-primary/80">
                reported feeling an enhanced restorative experience with fewer spontaneous awakenings throughout the night.
              </p>
            </div>
          </div>
        </div>

        {/* Footnote */}
        <div className="mt-12 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            *Clinical data based on Sleep Daily internal research group, May 2024.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClinicalTrials;