type NursingCardProps = {
	title: string;
	description: string;
};

export function NursingCard({ title, description }: NursingCardProps) {
	return (
		<div className="flex w-104 flex-col gap-2 bg-zinc-100 p-6">
			<span className="font-semibold text-lg text-primary">{title}</span>
			<span className="font-medium">{description}</span>
		</div>
	);
}
