import { useEffect } from "react";
import { DentistryCard } from "../components/dentistry-card";

export function Dentistry() {
	useEffect(() => {
		document.title = "Medicina Dentária";
	});

	const specialties = [
		{
			title: "Endodontia",
			description: "Tratamento da polpa dentária e dos canais radiculares.",
		},
		{
			title: "Odontopediatria",
			description: "Cuidados de saúde oral em crianças.",
		},
		{
			title: "Ortodontia",
			description: "Correção do alinhamento dentário e oclusão.",
		},
		{
			title: "Prostodontia",
			description: "Reabilitação oral com próteses dentárias.",
		},
		{
			title: "Cirurgia Oral",
			description: "Procedimentos cirúrgicos na cavidade oral.",
		},
		{
			title: "Implantologia",
			description: "Colocação de implantes dentários.",
		},
		{
			title: "Periodontologia",
			description: "Tratamento das gengivas e tecidos de suporte.",
		},
		{
			title: "Harmonização Orofacial",
			description: "Procedimentos estéticos para equilíbrio facial.",
		},
	];

	return (
		<>
			<div className="bg-zinc-950 px-80 py-56">
				<h1 className="text-center font-semibold text-5xl text-white">
					Medicina Dentária
				</h1>
			</div>
			<div className="space-y-6 bg-primary px-80 py-28">
				<p className="max-w-4xl font-medium text-lg text-white">
					A Clínica Dr. Almeno Vieira Leite disponibiliza um serviço completo de
					Medicina Dentária, pautado por elevados padrões de qualidade e rigor
					clínico.
				</p>
			</div>
			<div className="px-80 py-28">
				<div className="flex flex-col items-center gap-8">
					<div className="flex gap-8">
						{specialties.slice(0, 4).map(({ title, description }) => (
							<DentistryCard
								key={title}
								title={title}
								description={description}
							/>
						))}
					</div>
					<div className="flex gap-8">
						{specialties.slice(4, 8).map(({ title, description }) => (
							<DentistryCard
								key={title}
								title={title}
								description={description}
							/>
						))}
					</div>
				</div>
			</div>
		</>
	);
}
