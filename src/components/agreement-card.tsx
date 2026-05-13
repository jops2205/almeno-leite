type AgreementCardProps = {
	imagePath: string;
	name: string;
};

export function AgreementCard({ imagePath, name }: AgreementCardProps) {
	return (
		<div className="flex h-36 w-56 items-center justify-center p-4">
			<img src={imagePath} alt={name} />
		</div>
	);
}
