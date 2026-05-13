type ExamCardProps = {
	title: string;
	description: string;
};

export function ExamCard({ title, description }: ExamCardProps) {
	return (
		<div className="flex w-96 flex-col gap-2 bg-zinc-100 p-6">
			<span className="font-semibold text-lg text-primary">{title}</span>
			<span className="font-medium">{description}</span>
		</div>
	);
}
