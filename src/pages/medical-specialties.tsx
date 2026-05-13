import { useEffect } from "react";
import {
	FaAllergies,
	FaAppleAlt,
	FaHeartbeat,
	FaTint,
	FaUserMd,
} from "react-icons/fa";
import {
	FaBaby,
	FaBrain,
	FaEye,
	FaHeadSideMask,
	FaLungs,
	FaNotesMedical,
	FaStethoscope,
	FaVenusMars,
} from "react-icons/fa6";
import { SpecialtyCard } from "../components/specialty-card";

export function MedicalSpecialties() {
	useEffect(() => {
		document.title = "Especialidades Médicas";
	});

	const specialties = [
		{
			name: "Cardiologia",
			icon: <FaHeartbeat className="size-12" />,
		},
		{
			name: "Cirurgia Vascular",
			icon: <FaNotesMedical className="size-12" />,
		},
		{
			name: "Dermatologia",
			icon: <FaAllergies className="size-12" />,
		},
		{
			name: "Endocrinologia",
			icon: <FaAppleAlt className="size-12" />,
		},
		{
			name: "Ginecologia/Obstetrícia",
			icon: <FaVenusMars className="size-12" />,
		},
		{
			name: "Medicina Geral e Familiar",
			icon: <FaUserMd className="size-12" />,
		},
		{
			name: "Nefrologia",
			icon: <FaTint className="size-12" />,
		},
		{
			name: "Neurologia",
			icon: <FaBrain className="size-12" />,
		},
		{
			name: "Oftalmologia",
			icon: <FaEye className="size-12" />,
		},
		{
			name: "Otorrinolaringologia",
			icon: <FaHeadSideMask className="size-12" />,
		},
		{
			name: "Pediatria",
			icon: <FaBaby className="size-12" />,
		},
		{
			name: "Pneumologia",
			icon: <FaLungs className="size-12" />,
		},
		{
			name: "Psiquiatria",
			icon: <FaBrain className="size-12" />,
		},
		{
			name: "Urologia",
			icon: <FaStethoscope className="size-12" />,
		},
	];

	return (
		<>
			<div className="bg-zinc-950 px-80 py-56">
				<h1 className="text-center font-semibold text-5xl text-white">
					Especialidades Médicas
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
					{specialties.slice(4, 8).map(({ icon, name }, index) => (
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
					{specialties.slice(8, 12).map(({ icon, name }, index) => (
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
					{specialties.slice(12, 14).map(({ icon, name }, index) => (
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
