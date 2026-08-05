import { cn } from "~/lib/utils";

interface FormInputProps {
  formLabel?: string;
  placeholder?: string;
  type?: string;
  className?: string;
  [key: string]: unknown;
}

export function FormInput({
  formLabel,
  placeholder,
  type = "text",
  className,
  ...props
}: FormInputProps) {
  return (
    <label className="inline-block w-full">
      {formLabel}
      <input
        type={type}
        placeholder={placeholder}
        className={cn(
          "mt-2 w-full bg-surface-container-low border-none focus:outline-offset-0 text-on-background placeholder:text-on-background/45 px-4 py-3.5 rounded-md focus:outline-primary/80",
          className,
        )}
        {...props}
      />
    </label>
  );
}
