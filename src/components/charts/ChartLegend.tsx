import { getLabelColor } from '../../utils/colors';

type ChartLegendProps = {
  labels: string[];
  hiddenLabels: string[];
  onToggleLabel: (label: string) => void;
};

export function ChartLegend({ labels, hiddenLabels, onToggleLabel }: ChartLegendProps) {
  return (
    <div className='flex flex-nowrap items-center gap-2 overflow-x-auto pb-1'>
      {labels.map((label) => {
        const isHidden = hiddenLabels.includes(label);

        return (
          <button
            key={label}
            type='button'
            aria-pressed={!isHidden}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
              isHidden
                ? 'border-slate-200 bg-slate-50 text-slate-400 line-through opacity-60'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950'
            }`}
            onClick={() => onToggleLabel(label)}>
            <span className='h-2.5 w-2.5 rounded-full' style={{ backgroundColor: getLabelColor(label) }} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
