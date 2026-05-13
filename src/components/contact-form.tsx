import { Checkbox } from "./checkbox";
import { Input } from "./input";
import { Select } from "./select";

const specialtyOptions = [
	{
		text: "Cardiologia",
		value: "cardiology",
	},
	{
		text: "Cirurgia Vascular",
		value: "vascular_surgery",
	},
	{
		text: "Dermatologia",
		value: "dermatology",
	},
	{
		text: "Endocrinologia",
		value: "endocrinology",
	},
	{
		text: "Ginecologia/Obstetrícia",
		value: "gynecology_obstetrics",
	},
	{
		text: "Medicina Geral e Familiar",
		value: "general_family_medicine",
	},
	{
		text: "Nefrologia",
		value: "nephrology",
	},
	{
		text: "Neurologia",
		value: "neurology",
	},
	{
		text: "Oftalmologia",
		value: "ophthalmology",
	},
	{
		text: "Otorrinolaringologia",
		value: "otolaryngology",
	},
	{
		text: "Pediatria",
		value: "pediatrics",
	},
	{
		text: "Pneumologia",
		value: "pulmonology",
	},
	{
		text: "Psiquiatria",
		value: "psychiatry",
	},
	{
		text: "Urologia",
		value: "urology",
	},
	{
		text: "Nutrição",
		value: "nutrition",
	},
	{
		text: "Osteopatia",
		value: "osteopathy",
	},
	{
		text: "Podologia",
		value: "podiatry",
	},
	{
		text: "Psicologia",
		value: "psychology",
	},
	{
		text: "Psicomotricidade",
		value: "psychomotricity",
	},
	{
		text: "Terapia da Fala",
		value: "speech_therapy",
	},
];

export function ContactForm() {
	return (
		<div id="contact-form" className="w-1/2 space-y-10 bg-zinc-100 px-16 py-28">
			<h2 className="font-semibold text-5xl text-primary">
				Marque a sua consulta!
			</h2>
			<form className="space-y-6">
				<Input placeholder="Nome e Apelido" />
				<div className="flex gap-6">
					<Input placeholder="E-mail" />
					<Input placeholder="Telefone" />
				</div>
				<Select
					placeholder="Especialidade"
					options={specialtyOptions}
					onChange={() => {}}
				/>
				<div className="flex gap-2">
					<Checkbox />
					<p className="-mt-0.5 text-sm text-zinc-700">
						Autorizo a Clínica Dr. Almeno Vieira Leite a recolher e tratar os
						meus dados, nos termos da{" "}
						<span className="text-primary underline">
							política de privacidade
						</span>{" "}
						que conheço e aceito, garantindo-me os direitos de proteção de dados
						pessoais.
					</p>
				</div>
				<button
					type="submit"
					className="mt-2 rounded-full bg-primary px-7 py-3.5 text-white transition-colors hover:bg-primary/80">
					Marcar Consulta
				</button>
			</form>
		</div>
	);
}
