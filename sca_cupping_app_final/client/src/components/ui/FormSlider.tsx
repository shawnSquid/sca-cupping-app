import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Controller, Control, FieldValues, Path } from "react-hook-form";

interface FormSliderProps<T extends FieldValues> {
    control: Control<T>;
    name: Path<T>;
    label: string;
    min?: number;
    max?: number;
    step?: number;
    className?: string;
}

export function FormSlider<T extends FieldValues>({
    control,
    name,
    label,
    min = 0,
    max = 10,
    step = 0.25,
    className,
}: FormSliderProps<T>) {
    return (
        <div className={className}>
            <div className="flex justify-between mb-4">
                <Label className="text-base">{label}</Label>
                <Controller
                    name={name}
                    control={control}
                    render={({ field }) => (
                        <span className="text-xl font-bold text-primary">{Number(field.value).toFixed(2)}</span>
                    )}
                />
            </div>
            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <Slider
                        min={min}
                        max={max}
                        step={step}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                        className="py-4"
                    />
                )}
            />
        </div>
    );
}
