import { useEffect } from "react";
import { HomeServiceCard } from "../components/home-service-card";

export function HomeServices() {
	useEffect(() => {
		document.title = "Serviços no Domicílio";
	});

 const services = [
  {
    title: "Consultas de Medicina Geral e Familiar",
    description:
      "Acompanhamento médico generalista com avaliação e orientação clínica.",
  },
  {
    title: "Consultas de Medicina Dentária",
    description:
      "Cuidados de saúde oral com avaliação, diagnóstico e tratamento dentário.",
  },
  {
    title: "Colheitas para Análises Clínicas",
    description:
      "Recolha de amostras biológicas no domicílio para análises laboratoriais.",
  },
  {
    title: "Serviços de Enfermagem",
    description:
      "Prestação de cuidados de enfermagem personalizados no domicílio.",
  },
  {
    title: "Psicomotricidade",
    description:
      "Intervenção terapêutica focada no desenvolvimento motor e cognitivo.",
  },
  {
    title: "Exames",
    description:
      "Realização de exames clínicos no domicílio sempre que aplicável.",
  },
];

	return (
		<>
			<div className="bg-zinc-950 px-80 py-56">
				<h1 className="text-center font-semibold text-5xl text-white">
					Serviços no Domicílio
				</h1>
			</div>
			<div className="space-y-6 bg-primary px-80 py-28">
				<p className="max-w-4xl font-medium text-lg text-white">
					A Clínica Dr. Almeno Vieira Leite disponibiliza um conjunto abrangente
					de serviços ao domicílio, assegurando cuidados de saúde personalizados
					no conforto da residência dos utentes.
				</p>
			</div>
						<div className="px-80 py-28">
							<div className="flex flex-col items-center gap-10">
								<div className="flex gap-10">
									{services.slice(0, 3).map(({ title, description }) => (
										<HomeServiceCard
											key={title}
											title={title}
											description={description}
										/>
									))}
								</div>
								<div className="flex gap-10">
									{services.slice(3, 6).map(({ title, description }) => (
										<HomeServiceCard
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
