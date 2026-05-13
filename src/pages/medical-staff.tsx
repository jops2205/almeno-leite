import { useEffect } from "react";
import drAlvaroPratasBalhauCirurgiaVascular from "../assets/medical-staff/dr-alvaro-pratas-balhau-cirurgia-vascular.jpg";
import drDanielMirandaOtorrinolaringologia from "../assets/medical-staff/dr-daniel-miranda-otorrinolaringologia.jpg";
import drJoaoCarvalhoOrtopedia from "../assets/medical-staff/dr-joao-carvalho-ortopedia.jpg";
import drJulioEsperancaOsteopatia from "../assets/medical-staff/dr-julio-esperanca-osteopatia.jpg";
import drManuelLeiteMgf from "../assets/medical-staff/dr-manuel-leite-mgf.jpg";
import draAnaMenezesOtorrinolaringologia from "../assets/medical-staff/dra-ana-menezes-otorrinolaringologia.jpg";
import draHeleCerqueiraDermatologia from "../assets/medical-staff/dra-hele-cerqueira-dermatologia.jpg";
import draIsabelPereiraMgf from "../assets/medical-staff/dra-isabel-pereira-mgf.jpg";
import draJoanaNogueiraTerapiaDaFala from "../assets/medical-staff/dra-joana-nogueira-terapia-da-fala.jpg";
import draJoanaRochaNefrologia from "../assets/medical-staff/dra-joana-rocha-nefrologia.jpg";
import draJulietaRamalhoMedInterna from "../assets/medical-staff/dra-julieta-ramalho-med-interna.jpg";
import draKarlaMarinMgf from "../assets/medical-staff/dra-karla-marin-mgf.jpg";
import draLuisaCardosoGinecologia from "../assets/medical-staff/dra-luisa-cardoso-ginecologia.jpg";
import draLurdesFerreiraPneumologia from "../assets/medical-staff/dra-lurdes-ferreira-pneumologia.png";
import draMarianaAntunesNutricao from "../assets/medical-staff/dra-mariana-antunes-nutrição.jpg";
import draMarianaCastroPodologia from "../assets/medical-staff/dra-mariana-castro-podologia.jpg";
import draPatriciaBritoEndocrinologia from "../assets/medical-staff/dra-patricia-brito-endocrinologia.jpg";
import draSaraVarandaNeurologia from "../assets/medical-staff/dra-sara-varanda-neurologia.jpg";
import { DoctorCard } from "../components/doctor-card";

export function MedicalStaff() {
	useEffect(() => {
		document.title = "Corpo Clínico";
	});

	const medicalSpecialties = [
		{
			name: "Dr. António Costeira",
			specialty: "Cardiologia",
		},
		{
			imagePath: drAlvaroPratasBalhauCirurgiaVascular,
			name: "Dr. Alvaro Pratas Balhau",
			specialty: "Cirurgia Vascular",
		},
		{
			imagePath: draHeleCerqueiraDermatologia,
			name: "Dra. Hele Cerqueira",
			specialty: "Dermatologia",
		},
		{
			imagePath: draPatriciaBritoEndocrinologia,
			name: "Dra. Patrícia Brito",
			specialty: "Endocrinologia",
		},
		{
			name: "Dra. Sara Esteves Ferreira",
			specialty: "Endocrinologia",
		},
		{
			imagePath: draLuisaCardosoGinecologia,
			name: "Dra. Luísa Cardoso",
			specialty: "Ginecologia/Obstetrícia",
		},
		{
			imagePath: draIsabelPereiraMgf,
			name: "Dra. Isabel Pereira",
			specialty: "Medicina Geral e Familiar",
		},
		{
			imagePath: draKarlaMarinMgf,
			name: "Dra. Karla Marin",
			specialty: "Medicina Geral e Familiar",
		},
		{
			imagePath: drManuelLeiteMgf,
			name: "Dr. Manuel Leite",
			specialty: "Medicina Geral e Familiar",
		},
		{
			imagePath: draJulietaRamalhoMedInterna,
			name: "Dra. Julieta Ramalho",
			specialty: "Medicina Interna",
		},
		{
			imagePath: draJoanaRochaNefrologia,
			name: "Dra. Joana Rocha",
			specialty: "Nefrologia",
		},
		{
			imagePath: draSaraVarandaNeurologia,
			name: "Dra. Sara Dias Varanda",
			specialty: "Neurologia",
		},
		{
			name: "Dr. Vítor Lima",
			specialty: "Oftalmologia",
		},
		{
			name: "Dra. Josefina Serino",
			specialty: "Oftalmologia",
		},
		{
			imagePath: drJoaoCarvalhoOrtopedia,
			name: "Dr. João Carvalho",
			specialty: "Ortopedia",
		},
		{
			imagePath: drDanielMirandaOtorrinolaringologia,
			name: "Dr. Daniel Miranda",
			specialty: "Otorrinolaringologia",
		},
		{
			imagePath: draAnaMenezesOtorrinolaringologia,
			name: "Dra. Ana Sousa Menezes",
			specialty: "Otorrinolaringologia",
		},
		{
			name: "Dr. Aníbal Rocha",
			specialty: "Pediatria",
		},
		{
			imagePath: draLurdesFerreiraPneumologia,
			name: "Dra. Lurdes Ferreira",
			specialty: "Pneumologia",
		},
		{
			name: "Dra. Joana Vale Lages",
			specialty: "Pneumologia",
		},
		{
			name: "Dr. Sertório Timotéo",
			specialty: "Psiquiatria",
		},
		{
			name: "Dr. Jorge Cabral Ribeiro",
			specialty: "Urologia",
		},
	];

	const nonMedicalSpecialties = [
		{
			imagePath: draMarianaAntunesNutricao,
			name: "Dra. Mariana Antunes",
			specialty: "Nutrição",
		},
		{
			name: "Dra. Andreia Barbosa",
			specialty: "Psicologia",
		},
		{
			name: "Dra. Grace Kelly",
			specialty: "Psicologia",
		},
		{
			name: "Dra. Alexandra Mota",
			specialty: "Psicomotricidade",
		},
		{
			imagePath: draMarianaCastroPodologia,
			name: "Dra. Mariana Castro",
			specialty: "Podologia",
		},
		{
			name: "Dra. Sofia Ferreira",
			specialty: "Podologia",
		},
		{
			imagePath: draJoanaNogueiraTerapiaDaFala,
			name: "Dra. Joana Nogueira",
			specialty: "Terapia da Fala",
		},
		{
			name: "Dr. Pedro Fernandes",
			specialty: "Osteopatia",
		},
		{
			imagePath: drJulioEsperancaOsteopatia,
			name: "Dr. Júlio Esperança",
			specialty: "Osteopatia",
		},
	];

	const dentistry = [
		{
			name: "Dra. Ana Raquel Liz Almeida",
			specialty: "Medicina Dentária Geral/Ortodontia",
		},
		{
			name: "Dra. Ana Rita Fernandes",
			specialty: "Endodontia",
		},
		{
			name: "Dra. Catarina Vieira Leite",
			specialty: "Medicina Dentária Geral/Odontopediatria",
		},
		{
			name: "Dra. Abílio Pinha de Almeida",
			specialty: "Implantologia/Periodontologia",
		},
	];

	return (
		<>
			<div className="bg-zinc-950 px-80 py-56">
				<h1 className="text-center font-semibold text-5xl text-white">
					Corpo Clínico
				</h1>
			</div>
			<div className="bg-primary px-80 py-28">
				<p className="max-w-4xl font-medium text-lg text-white">
					Contamos com uma equipa multidisciplinar, pautada pelo rigor,
					profissionalismo e excelência na prestação de cuidados de saúde aos
					nossos pacientes.
				</p>
			</div>
			<div className="px-80 pt-28 pb-10">
				<h2 className="mb-10 font-semibold text-4xl text-primary">
					Especialidades Médicas
				</h2>
				<div className="flex flex-col items-center gap-20">
					<div className="flex w-full justify-between">
						{medicalSpecialties
							.slice(0, 4)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
					<div className="flex w-full justify-between">
						{medicalSpecialties
							.slice(4, 8)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
					<div className="flex w-full justify-between">
						{medicalSpecialties
							.slice(8, 12)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
					<div className="flex w-full justify-between">
						{medicalSpecialties
							.slice(12, 16)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
					<div className="flex w-full justify-between">
						{medicalSpecialties
							.slice(16, 20)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
					<div className="flex gap-20">
						{medicalSpecialties
							.slice(20, 22)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
				</div>
			</div>
			<div className="px-80 pt-10 pb-28">
				<h2 className="mb-10 font-semibold text-4xl text-primary">
					Especialidades Não Médicas
				</h2>
				<div className="flex flex-col items-center gap-20">
					<div className="flex w-full justify-between">
						{nonMedicalSpecialties
							.slice(0, 4)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
					<div className="flex w-full justify-between">
						{nonMedicalSpecialties
							.slice(4, 8)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
					<div className="flex w-full justify-center">
						{nonMedicalSpecialties
							.slice(8, 9)
							.map(({ imagePath, name, specialty }) => (
								<DoctorCard
									key={name}
									imagePath={imagePath}
									name={name}
									specialty={specialty}
								/>
							))}
					</div>
				</div>
			</div>
			<div className="px-80 pt-10 pb-28">
				<h2 className="mb-10 font-semibold text-4xl text-primary">
					Medicina Dentária
				</h2>
				<div className="flex flex-col items-center gap-20">
					<div className="flex w-full justify-between">
						{dentistry.slice(0, 4).map(({ name, specialty }) => (
							<DoctorCard key={name} name={name} specialty={specialty} />
						))}
					</div>
				</div>
			</div>
		</>
	);
}
