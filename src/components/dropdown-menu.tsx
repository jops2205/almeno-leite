import {
	Content,
	Item,
	Portal,
	Root,
	Trigger,
} from "@radix-ui/react-dropdown-menu";
import { cn } from "../lib/utils";

export function DropdownMenu({ children }: { children: React.ReactNode }) {
	return <Root>{children}</Root>;
}

export function DropdownMenuTrigger({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<Trigger className="cursor-pointer outline-none" asChild>
			{children}
		</Trigger>
	);
}

type DropdownMenuContentProps = {
	children: React.ReactNode;
	className?: string;
};

export function DropdownMenuContent({
	children,
	className,
}: DropdownMenuContentProps) {
	return (
		<Portal>
			<Content
				align="start"
				className={cn("z-50 space-y-1 bg-white p-2 shadow-xs", className)}>
				{children}
			</Content>
		</Portal>
	);
}

type DropdownMenuItemProps = {
	children: React.ReactNode;
	className?: string;
	onSelect?(): void;
};

export function DropdownMenuItem({
	children,
	className,
	onSelect,
}: DropdownMenuItemProps) {
	return (
		<Item
			onSelect={onSelect}
			className={cn(
				"flex min-h-10 cursor-pointer items-center px-4 py-1 text-sm outline-none transition-colors data-highlighted:bg-zinc-200/35",
				className,
			)}>
			{children}
		</Item>
	);
}
