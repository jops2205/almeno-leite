import { Indicator, Root } from "@radix-ui/react-checkbox";
import { FaCheck } from "react-icons/fa6";
import { cn } from "../lib/utils";

export function Checkbox({
	className,
	...props
}: React.ComponentProps<typeof Root>) {
	return (
		<Root
			className={cn(
				"flex size-4 shrink-0 items-center justify-center rounded-sm border border-zinc-400 outline-none",
				className,
			)}
			{...props}>
			<Indicator className="grid place-content-center text-current transition-none [&>svg]:size-3.5">
				<FaCheck />
			</Indicator>
		</Root>
	);
}
