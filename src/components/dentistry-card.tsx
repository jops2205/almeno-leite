type DentistryCardProps = {
	title: string;
	description: string;
};

export function DentistryCard({ title, description }: DentistryCardProps) {
	return (
		<div className="flex w-72 flex-col gap-2 bg-zinc-100 p-6">
			<span className="font-semibold text-lg text-primary">{title}</span>
			<span className="font-medium">{description}</span>
		</div>
	);
}
