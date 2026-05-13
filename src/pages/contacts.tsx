import { useEffect } from "react";
import contactBanner from "../assets/banners/contacts.jpg";
import { ContactForm } from "../components/contact-form";
import { MapView } from "../components/map-view";

export function Contacts() {
	useEffect(() => {
		document.title = "Contactos";
	});

	return (
		<>
			<div
				className="bg-center bg-cover px-80 py-56"
				style={{
					backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${contactBanner})`,
				}}>
				<h1 className="text-center font-semibold text-5xl text-white">
					Contactos
				</h1>
			</div>
			<div className="bg-primary px-80 py-28">
				<p className="font-medium text-lg text-white">
					Tem alguma questão? Fale connosco. <br />A nossa equipa está
					disponível para o ajudar e esclarecer todas as suas dúvidas.
				</p>
			</div>
			<div className="flex">
				<ContactForm />
				<MapView />
			</div>
		</>
	);
}
