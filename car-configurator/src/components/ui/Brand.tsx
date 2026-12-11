import { NaiamLogo } from '@/components/ui/NaiamLogo';

export function Brand() {
  return (
    <div
      data-ui-enter="brand"
      className="pointer-events-none select-none"
    >
      <div className="flex items-center gap-3">
<NaiamLogo className="h-8 w-[80px] shrink-0 sm:h-10 sm:w-[100px]" />
        <div className="hidden leading-tight min-[560px]:block">
          <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-white/45">
            Configurator
          </p>
          <h1 className="text-shadow-glow text-lg font-semibold tracking-tight text-white">
            BMW E46 <span className="text-white/40">/ Coupé</span>
          </h1>
        </div>
      </div>
    </div>
  );
}
