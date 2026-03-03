import { Checkbox } from "@/components/ui/checkbox";
import { Controller, Control, FieldValues, Path } from "react-hook-form";

interface FormCheckboxGroupProps<T extends FieldValues> {
    control: Control<T>;
    name: Path<T>;
    options: string[];
    maxSelections?: number;
    className?: string;
}

export function FormCheckboxGroup<T extends FieldValues>({
    control,
    name,
    options,
    maxSelections,
    className,
}: FormCheckboxGroupProps<T>) {
    return (
        <div className={className}>
            {options.map((option) => (
                <Controller
                    key={option}
                    name={name}
                    control={control}
                    render={({ field }) => (
                        <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-background/50 transition-colors">
                            <Checkbox
                                id={`${name}-${option}`}
                                checked={Array.isArray(field.value) && field.value.includes(option)}
                                onCheckedChange={(checked) => {
                                    const currentValue = Array.isArray(field.value) ? field.value : [];
                                    if (checked) {
                                        if (!maxSelections || currentValue.length < maxSelections) {
                                            field.onChange([...currentValue, option]);
                                        }
                                    } else {
                                        field.onChange(currentValue.filter((v: string) => v !== option));
                                    }
                                }}
                            />
                            <label htmlFor={`${name}-${option}`} className="text-sm cursor-pointer flex-1">
                                {option}
                            </label>
                        </div>
                    )}
                />
            ))}
        </div>
    );
}
