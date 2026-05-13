import { FaUserMd } from "react-icons/fa";

type DoctorCardProps = {
	imagePath?: string;
	name: string;
	specialty: string;
};

export function DoctorCard({ imagePath, name, specialty }: DoctorCardProps) {
	return (
		<div className="flex w-fit flex-col items-center gap-2">
			{imagePath ? (
				<img src={imagePath} alt={`${name} - ${specialty}`} className="w-64" />
			) : (
				<div className="flex h-80 w-64 items-center justify-center bg-primary">
					<FaUserMd className="size-24 text-white" />
				</div>
			)}
			<div className="text-center">
				<span className="block font-semibold text-lg text-primary">{name}</span>
				<span className="font-medium text-xs uppercase">{specialty}</span>
			</div>
		</div>
	);
}
