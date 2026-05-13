import { useEffect } from "react";
import { FaAppleAlt } from "react-icons/fa";
import {
	FaBone,
	FaBrain,
	FaComments,
	FaPersonRunning,
	FaShoePrints,
} from "react-icons/fa6";
import { SpecialtyCard } from "../components/specialty-card";

export function NonMedicalSpecialties() {
	useEffect(() => {
		document.title = "Especialidades Não Médicas";
	});

	const specialties = [
		{
			name: "Nutrição",
			icon: <FaAppleAlt className="size-12" />,
		},
		{
			name: "Osteopatia",
			icon: <FaBone className="size-12" />,
		},
		{
			name: "Podologia",
			icon: <FaShoePrints className="size-12" />,
		},
		{
			name: "Psicologia",
			icon: <FaBrain className="size-12" />,
		},
		{
			name: "Psicomotricidade",
			icon: <FaPersonRunning className="size-12" />,
		},
		{
			name: "Terapia da Fala",
			icon: <FaComments className="size-12" />,
		},
	];

	return (
		<>
			<div className="bg-zinc-950 px-80 py-56">
				<h1 className="text-center font-semibold text-5xl text-white">
					Especialidades Não Médicas
				</h1>
			</div>
			<div className="flex flex-col items-center gap-14 px-80 py-28">
				<div className="flex gap-14">
					{specialties.slice(0, 4).map(({ icon, name }, index) => (
						<SpecialtyCard
							key={name}
							icon={icon}
							name={name}
							bgColor={index % 2 === 0 ? "zinc" : "primary"}
							iconColor={index % 2 === 0 ? "primary" : "zinc"}
						/>
					))}
				</div>
				<div className="flex gap-14">
					{specialties.slice(4, 6).map(({ icon, name }, index) => (
						<SpecialtyCard
							key={name}
							icon={icon}
							name={name}
							bgColor={index % 2 === 0 ? "zinc" : "primary"}
							iconColor={index % 2 === 0 ? "primary" : "zinc"}
						/>
					))}
				</div>
			</div>
		</>
	);
}
