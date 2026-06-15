import { useEffect } from "react";
import advanceCareLogo from "../assets/agreements/advance-care-logo.png";
import allianzLogo from "../assets/agreements/allianz-logo.svg";
import dentinetLogo from "../assets/agreements/dentinet-logo.png";
import futureHeathcareLogo from "../assets/agreements/future-healthcare-logo.png";
import medicareLogo from "../assets/agreements/medicare-logo.svg";
import medisDentalLogo from "../assets/agreements/medis-dental-logo.jpg";
import medisLogo from "../assets/agreements/medis-logo.svg";
import multicareLogo from "../assets/agreements/multicare-logo.svg";
import rnaMedicalLogo from "../assets/agreements/rna-medical-logo.png";
import snsLogo from "../assets/agreements/sns-logo.png";
import SSCGDLogo from "../assets/agreements/sscgd-logo.png";
import volunteerFirefightersLogo from "../assets/agreements/volunteer-firefighters-logo.jpg";
import agreementBanner from "../assets/banners/agreements.jpg";
import { AgreementCard } from "../components/agreement-card";

export function Agreements() {
	useEffect(() => {
		document.title = "Acordos e Convenções";
	});

	const agreements = [
		{
			imagePath: medicareLogo,
			name: "Medicare",
		},
		{
			imagePath: advanceCareLogo,
			name: "Advance Care",
		},
		{
			imagePath: multicareLogo,
			name: "Multicare",
		},
		{
			imagePath: allianzLogo,
			name: "Allianz",
		},
		{
			imagePath: medisLogo,
			name: "Médis",
		},
		{
			imagePath: medisDentalLogo,
			name: "Médis Dental",
		},
		{
			imagePath: SSCGDLogo,
			name: "Serviços Sociais da Caixa Geral de Depósitos",
		},
		{
			imagePath: rnaMedicalLogo,
			name: "RNA Medical",
		},
		{
			imagePath: dentinetLogo,
			name: "Dentinet",
		},
		{
			imagePath: futureHeathcareLogo,
			name: "Future Healthcare",
		},
		{
			imagePath: snsLogo,
			name: "Cheque Dentista",
		},
		{
			imagePath: volunteerFirefightersLogo,
			name: "Bombeiros Voluntários",
		},
	];

	return (
		<>
			<div
				className="bg-center bg-cover px-80 py-56"
				style={{
					backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${agreementBanner})`,
				}}>
				<h1 className="text-center font-semibold text-5xl text-white">
					Acordos e Convenções
				</h1>
			</div>
			<div className="space-y-4 bg-primary px-80 py-28">
				<p className="max-w-4xl font-medium text-lg text-white">
					Dispomos de acordos com as principais seguradoras, subsistemas de
					saúde e equiparados.
				</p>
				<p className="max-w-4xl font-medium text-lg text-white">
					Algumas consultas e atos médicos poderão não estar abrangidos. Em caso
					de dúvida entre em contacto com a nossa equipa ou com a sua entidade
					financiadora.
				</p>
			</div>
			<div className="flex flex-col gap-12 px-80 py-28">
				<div className="flex justify-center gap-24">
					{agreements.slice(0, 4).map(({ imagePath, name }) => (
						<AgreementCard key={imagePath} imagePath={imagePath} name={name} />
					))}
				</div>
				<div className="flex justify-center gap-24">
					{agreements.slice(4, 8).map(({ imagePath, name }) => (
						<AgreementCard key={imagePath} imagePath={imagePath} name={name} />
					))}
				</div>
				<div className="flex justify-center gap-24">
					{agreements.slice(8, 12).map(({ imagePath, name }) => (
						<AgreementCard key={imagePath} imagePath={imagePath} name={name} />
					))}
				</div>
			</div>
		</>
	);
}
