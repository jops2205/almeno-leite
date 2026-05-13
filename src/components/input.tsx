import { useId } from "react";
import { cn } from "../lib/utils";
import { FormMessage } from "./form-message";

type InputProps = Omit<React.ComponentProps<"input">, "id"> & {
	error?: string;
};

export function Input({ placeholder, className, error, ...props }: InputProps) {
	const id = useId();

	return (
		<div className="relative w-full">
			<input
				id={id}
				placeholder=" "
				className={cn(
					"peer h-13 w-full border-zinc-400 border-b bg-zinc-100 pt-4 outline-none transition-colors placeholder:text-sm placeholder:text-zinc-700 focus:border-primary",
					error && "border-red-700!",
					className,
				)}
				{...props}
			/>
			<label
				htmlFor={id}
				className="pointer-events-none absolute top-2 left-0 text-xs text-zinc-700 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs">
				{placeholder}
			</label>
			<FormMessage error={error} />
		</div>
	);
}
