import {
	Content,
	Icon,
	Item,
	ItemText,
	Portal,
	Root,
	Trigger,
	Value,
	Viewport,
} from "@radix-ui/react-select";
import { useId, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { cn } from "../lib/utils";
import { FormMessage } from "./form-message";

type SelectOption = {
	text: string;
	value: string;
};

type SelectProps = {
	options: SelectOption[];
	placeholder: string;
	value?: string;
	error?: string;
	onChange: (value: string) => void;
};

export function Select({
	options,
	placeholder,
	error,
	value,
	onChange,
}: SelectProps) {
	const id = useId();
	const [selectedValue, setSelectedValue] = useState(value);

	const handleSelectValue = (value: string) => {
		setSelectedValue(value);
		onChange(value);
	};

	return (
		<div>
			<div className="relative">
				<label
					htmlFor={id}
					className={cn(
						"pointer-events-none absolute top-1/2 left-0 z-10 -translate-y-1/2 text-zinc-700 transition-all",
						selectedValue && "top-2 translate-y-0 text-xs",
					)}>
					{placeholder}
				</label>
				<Root value={value} onValueChange={handleSelectValue}>
					<Trigger
						id={id}
						className={cn(
							"relative h-13 w-full border-zinc-400 border-b bg-zinc-100 pt-4 text-left text-zinc-700 outline-none transition-colors focus:border-primary",
							error && "border-red-700!",
						)}>
						<Value />
						<Icon className="absolute top-1/2 right-0.5 -translate-y-1/2">
							<FaChevronDown />
						</Icon>
					</Trigger>
					<Portal>
						<Content
							position="popper"
							className="z-50 max-h-64 w-(--radix-select-trigger-width) overflow-hidden border border-zinc-100 bg-zinc-100 shadow-xs">
							<Viewport className="p-2">
								{options.map(({ text, value }) => (
									<Item
										key={value}
										value={value}
										className="p-2 text-sm outline-none data-highlighted:bg-zinc-200/35 data-[state=checked]:font-semibold">
										<ItemText>{text}</ItemText>
									</Item>
								))}
							</Viewport>
						</Content>
					</Portal>
				</Root>
			</div>
			<FormMessage error={error} />
		</div>
	);
}
