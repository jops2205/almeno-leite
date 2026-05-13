import { useEffect } from "react";
import { ExamCard } from "../components/exam-card";

export function MedicalExams() {
	useEffect(() => {
		document.title = "Exames Médicos";
	});

	const exams = [
		{
			title: "Audiograma",
			description:
				"Avaliação da capacidade auditiva e deteção de alterações da audição.",
		},
		{
			title: "ECG",
			description: "Exame que analisa a atividade elétrica do coração.",
		},
		{
			title: "Espirometria",
			description: "Avaliação da função respiratória e capacidade pulmonar.",
		},
		{
			title: "Polissonografia",
			description: "Estudo do sono para diagnóstico de perturbações do sono.",
		},
		{
			title: "Oximetria noturna",
			description: "Monitorização dos níveis de oxigénio durante o sono.",
		},
		{
			title: "Testes psicotécnicos",
			description:
				"Avaliação das aptidões psicológicas e cognitivas para condução.",
		},
	];

	return (
		<>
			<div className="bg-zinc-950 px-80 py-56">
				<h1 className="text-center font-semibold text-5xl text-white">
					Exames Médicos
				</h1>
			</div>
			<div className="space-y-6 bg-primary px-80 py-28">
				<p className="max-w-4xl font-medium text-lg text-white">
					Dispomos de um vasto leque de exames complementares de diagnóstico,
					abrangendo diversas especialidades médicas, de forma a assegurar uma
					resposta mais célere, eficaz e ajustada às necessidades dos nossos
					utentes.
				</p>
			</div>
			<div className="px-80 py-28">
				<div className="flex flex-col items-center gap-10">
					<div className="flex gap-10">
						{exams.slice(0, 3).map(({ title, description }) => (
							<ExamCard key={title} title={title} description={description} />
						))}
					</div>
					<div className="flex gap-10">
						{exams.slice(3, 6).map(({ title, description }) => (
							<ExamCard key={title} title={title} description={description} />
						))}
					</div>
				</div>
			</div>
		</>
	);
}
