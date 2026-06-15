import { useEffect } from "react";
import { FaUserMd } from "react-icons/fa";
import { FaClock, FaHandHoldingMedical } from "react-icons/fa6";

export function Home() {
	useEffect(() => {
		document.title = "A Clínica";
	});

	return (
		<>
			<div className="space-y-16 bg-zinc-950 px-80 py-56 font-semibold text-white">
				<h1 className="max-w-lg text-balance text-5xl">
					Várias especialidades, um só compromisso: a sua saúde
				</h1>
				<a
					href="#contact-form"
					className="rounded-full bg-primary px-8 py-4 uppercase transition-colors hover:bg-primary/80">
					Marcar a sua consulta
				</a>
			</div>
			<div className="space-y-4 bg-primary px-80 py-28">
				<p className="max-w-4xl font-medium text-lg text-white">
					Fundada em 1994, a Clínica Dr. Almeno Vieira Leite presta cuidados de
					saúde especializados em regime de ambulatório no concelho de Vieira do
					Minho, oferecendo um vasto conjunto de serviços, incluindo consultas
					de especialidade, análises clínicas, exames médicos e cuidados de
					enfermagem.
				</p>
				<p className="max-w-4xl font-medium text-lg text-white">
					A Clínica disponibiliza ainda um vasto leque de cuidados
					domiciliários, todos os dias da semana, proporcionando um maior
					conforto e bem-estar aos seus utentes e familiares.
				</p>
				<p className="max-w-4xl font-medium text-lg text-white">
					A experiência desenvolvida no decorrer de mais de 30 anos, permitiu
					elevar o seu nome como uma referência local no sector da saúde!
				</p>
			</div>
			<div className="flex flex-col items-center gap-16 px-80 py-28 text-primary">
				<h2 className="max-w-xl text-center font-semibold text-5xl">
					Procuramos a excelência todos os dias
				</h2>
				<div className="flex items-center gap-16">
					<div className="flex flex-col items-center gap-2">
						<FaClock className="size-12" />
						<span className="max-w-2xs text-center font-medium text-xl">
							Horário alargado de atendimento
						</span>
					</div>
					<div className="flex flex-col items-center gap-2">
						<FaUserMd className="size-12" />
						<span className="max-w-2xs text-center font-medium text-xl">
							Equipa multidisciplinar com mais de 40 profissionais
						</span>
					</div>
					<div className="flex flex-col items-center gap-2">
						<FaHandHoldingMedical className="size-12" />
						<span className="max-w-xs text-center font-medium text-xl">
							Acordo com as principais seguradoras e subsistemas
						</span>
					</div>
				</div>
			</div>
		</>
	);
}
