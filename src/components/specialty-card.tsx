import { cn } from "../lib/utils";

type SpecialtyCardProps = {
	icon: React.ReactNode;
	name: string;
	bgColor: "primary" | "zinc";
	iconColor: "primary" | "zinc";
};

export function SpecialtyCard({
	icon,
	name,
	bgColor,
	iconColor,
}: SpecialtyCardProps) {
	return (
		<div
			className={cn(
				"flex size-64 flex-col items-center justify-center gap-4 p-4",
				bgColor === "primary" ? "bg-primary" : "bg-zinc-100",
				iconColor === "primary" ? "text-primary" : "text-white",
			)}>
			{icon}
			<span className="font-medium">{name}</span>
		</div>
	);
}
