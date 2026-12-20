type Props = {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: (value: number) => void;
};

export default function Slider({
    label,
    value,
    min,
    max,
    step,
    onChange,
}: Props) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between">
                <span>{label}</span>
                <span>{value}</span>
            </div>

            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) =>
                    onChange(Number(e.target.value))
                }
                className="w-full"
            />
        </div>
    );
}