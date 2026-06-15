import { FaFacebook, FaInstagram } from "react-icons/fa6";

export function Footer() {
	return (
		<footer className="flex items-end justify-between bg-primary px-20 pt-12 pb-6 text-white">
			<div className="space-y-12">
				<div className="flex items-center justify-between">
					<div className="flex flex-col gap-4">
						<div>
							<h2 className="mb-1 font-semibold">Horário</h2>
							<p className="mb-0.5 text-sm">Segunda - Sexta: 08h00 às 20h00</p>
							<p className="mb-0.5 text-sm">Sábado: 08h00 às 13h00</p>
						</div>
						<div>
							<h2 className="mb-1 font-semibold">Morada</h2>
							<p className="text-sm">
								Avenida Professor Carlos Teixeira, Ed. Olmar II, nº 42, 4850-524
								Vieira do Minho
							</p>
						</div>
						<div>
							<h2 className="mb-1 font-semibold">Contactos</h2>
							<p className="mb-0.5 text-sm">
								253 648 685 -{" "}
								<span className="italic">Chamada rede fixa nacional</span>
							</p>
							<p className="mb-0.5 text-sm">
								927 500 389 -{" "}
								<span className="italic">Chamada rede móvel nacional</span>
							</p>
							<p className="mb-0.5 text-sm">geral@clinicadralmenoleite.pt</p>
						</div>
					</div>
				</div>
				<p className="font-semibold text-sm">
					© Clínica Dr. Almeno Vieira Leite. Todos os direitos reservados
				</p>
			</div>
			<div className="flex flex-col items-end gap-6">
				<p className="max-w-52 text-end font-medium text-sm">
					Acompanhe-nos através das nossas redes sociais.
				</p>
				<div className="flex gap-3.5">
					<FaFacebook className="size-5" />
					<FaInstagram className="size-5" />
				</div>
			</div>
		</footer>
	);
}
