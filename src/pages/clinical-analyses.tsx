import { useEffect } from "react";
import { FaMobileAlt } from "react-icons/fa";
import { FaBuilding, FaEnvelope } from "react-icons/fa6";

export function ClinicalAnalyses() {
	useEffect(() => {
		document.title = "Análises Clínicas";
	});

	return (
		<>
			<div className="bg-zinc-950 px-80 py-56">
				<h1 className="text-center font-semibold text-5xl text-white">
					Análises Clínicas
				</h1>
			</div>
			<div className="space-y-6 bg-primary px-80 py-28">
				<p className="max-w-5xl font-medium text-lg text-white">
					A Clínica Dr. Almeno Vieira Leite disponibiliza um serviço de análises
					clínicas em parceria com o UNILABS, assegurando qualidade, rigor e
					comodidade no acompanhamento da sua saúde.
				</p>
			</div>
			<div className="flex gap-8 px-80 py-28">
				<div className="flex w-1/4 flex-col items-center gap-8 bg-zinc-100 p-8">
					<div className="flex flex-col gap-4">
						<h3 className="font-medium text-xl text-zinc-700">
							Horário de Colheitas
						</h3>
						<div className="rounded-md bg-primary p-4 text-white">
							<p className="font-medium">Segunda-feira a sábado</p>
							<span className="font-semibold text-2xl">08h00 - 10h00</span>
						</div>
						<p className="text-sm text-zinc-700">
							Sem necessidade de marcação prévia na maioria dos exames.
						</p>
					</div>
				</div>
				<div className="flex w-1/4 flex-col items-center gap-8 bg-zinc-100 p-8">
					<div className="flex flex-col gap-4">
						<h3 className="font-medium text-xl text-zinc-700">Informações</h3>
						<div className="flex items-center gap-3">
							<p className="text-sm text-zinc-700">
								Atendimento por ordem de chegada
							</p>
						</div>
						<div className="flex items-center gap-3">
							<p className="max-w-52 text-sm text-zinc-700">
								Algumas análises requerem marcação prévia
							</p>
						</div>
						<div className="flex items-center gap-3">
							<p className="text-sm text-zinc-700">
								Serviço de colheitas ao domicílio disponível mediante
								agendamento
							</p>
						</div>
					</div>
				</div>
				<div className="flex w-1/4 flex-col items-center gap-8 bg-zinc-100 p-8">
					<div className="flex flex-col gap-4">
						<h3 className="font-medium text-xl text-zinc-700">
							Resultados das Análises
						</h3>
						<p className="text-sm text-zinc-700">
							Os resultados podem ser consultados através de:
						</p>
						<div className="flex items-center gap-3">
							<div className="flex size-8 items-center justify-center rounded-md bg-primary">
								<FaMobileAlt className="size-4 text-white" />
							</div>
							<h4 className="text-sm">App Saúde UNILABS</h4>
						</div>
						<div className="flex items-center gap-3">
							<div className="flex size-8 items-center justify-center rounded-md bg-primary">
								<FaEnvelope className="size-4 text-white" />
							</div>
							<h4 className="text-sm">Envio por e-mail</h4>
						</div>
						<div className="flex items-center gap-3">
							<div className="flex size-8 items-center justify-center rounded-md bg-primary">
								<FaBuilding className="size-4 text-white" />
							</div>
							<h4 className="text-sm">Levantamento presencial</h4>
						</div>
					</div>
				</div>
				<div className="flex w-1/4 flex-col items-center gap-8 bg-zinc-100 p-8">
					<div className="flex flex-col gap-4">
						<h3 className="font-medium text-xl text-zinc-700">
							Acordos e Convenções
						</h3>
						<div className="space-y-0.5">
							<h4 className="font-medium text-sm">SNS</h4>
							<p className="text-xs text-zinc-700">
								Mediante requisição P1 prescrita pelo médico de família
							</p>
						</div>
						<div className="space-y-0.5">
							<h4 className="font-medium text-sm">Análises Particulares</h4>
							<p className="text-xs text-zinc-700">
								De acordo com tabela própria
							</p>
						</div>
						<div className="space-y-2">
							<h4 className="font-medium text-sm">ADSE</h4>
							<h4 className="font-medium text-sm">Seguros e Subsistemas</h4>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
