import { FaRegCircleXmark } from "react-icons/fa6";

type FormMessageProps = {
	error?: string;
};

export function FormMessage({ error }: FormMessageProps) {
	return (
		<>
			{error && (
				<div className="mt-2 flex items-center gap-1.5 text-red-700">
					<FaRegCircleXmark />
					<span className="text-sm">{error}</span>
				</div>
			)}
		</>
	);
}
