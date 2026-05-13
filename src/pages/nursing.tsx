import { useEffect } from "react";
import { NursingCard } from "../components/nursing-card";

export function Nursing() {
	useEffect(() => {
		document.title = "Enfermagem";
	});

	const services = [
		{
			title: "Entubação nasogástrica",
			description:
				"Procedimento de colocação de sonda nasogástrica para apoio clínico.",
		},
		{
			title: "Algaliação",
			description:
				"Colocação e acompanhamento de algália de forma segura e confortável.",
		},
		{
			title: "Tratamento de feridas",
			description:
				"Cuidados e tratamento de feridas com realização de pensos adequados.",
		},
		{
			title: "Administração de injetáveis (IM/EV/SC)",
			description:
				"Administração segura de medicamentos por via intramuscular, endovenosa e subcutânea.",
		},
		{
			title: "Avaliação de parâmetros vitais",
			description:
				"Monitorização de tensão arterial, glicemia, pulso e outros sinais vitais.",
		},
		{
			title: "Atuação em situações de urgência",
			description:
				"Prestação de cuidados imediatos em situações de urgência e emergência.",
		},
	];

	return (
		<>
			<div className="bg-zinc-950 px-80 py-56">
				<h1 className="text-center font-semibold text-5xl text-white">
					Enfermagem
				</h1>
			</div>
			<div className="space-y-6 bg-primary px-80 py-28">
				<p className="max-w-4xl font-medium text-lg text-white">
					A Clínica Dr. Almeno Vieira Leite dispõe de uma equipa de enfermagem
					experiente, dinâmica e qualificada, preparada para realizar diversos
					procedimentos de enfermagem e prestar acompanhamento personalizado aos
					utentes de todas as faixas etárias, assegurando um cuidado próximo,
					humano e de excelência.
				</p>
			</div>
			<div className="px-80 py-28">
				<div className="flex flex-col items-center gap-10">
					<div className="flex gap-10">
						{services.slice(0, 3).map(({ title, description }) => (
							<NursingCard
								key={title}
								title={title}
								description={description}
							/>
						))}
					</div>
					<div className="flex gap-10">
						{services.slice(3, 6).map(({ title, description }) => (
							<NursingCard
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
