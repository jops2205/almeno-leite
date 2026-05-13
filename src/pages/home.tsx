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
			<div className="bg-primary px-80 py-28">
				<p className="max-w-5xl font-medium text-lg text-white">
					Fundada em 1994, a Clínica Dr. Almeno Vieira Leite presta cuidados de
					saúde especializados em regime de ambulatório no concelho de Vieira do
					Minho, oferecendo um vasto conjunto de especialidades médicas e não
					médicas, serviços e exames, tanto nas suas instalações como ao
					domicílio, assegurando conforto e segurança, e afirmando-se, ao longo
					de mais de 30 anos de experiência, como uma referência local no setor
					da saúde.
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
							Horário flexível e consultas sem demora
						</span>
					</div>
					<div className="flex flex-col items-center gap-2">
						<FaUserMd className="size-12" />
						<span className="max-w-2xs text-center font-medium text-xl">
							Equipa multidisciplinar ao seu serviço
						</span>
					</div>
					<div className="flex flex-col items-center gap-2">
						<FaHandHoldingMedical className="size-12" />
						<span className="max-w-xs text-center font-medium text-xl">
							Aceitamos os principais seguros e subsistemas
						</span>
					</div>
				</div>
			</div>
		</>
	);
}
