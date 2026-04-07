interface DetailRowProps {
  label: string;
  value: string;
  valueClassName?: string;
}

export const DetailRow = ({
  label,
  value,
  valueClassName = 'text-gray-900',
}: DetailRowProps) => (
  <div className="flex items-start justify-between py-2">
    <span className="text-[13px] text-gray-400">{label}</span>
    <span
      className={`max-w-[60%] text-right text-[13px] font-medium ${valueClassName}`}
    >
      {value}
    </span>
  </div>
);
