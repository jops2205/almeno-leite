import { Outlet, useLocation } from "react-router";
import { ContactForm } from "../components/contact-form";
import { Footer } from "../components/footer";
import { Header } from "../components/header";

export function DefaultLayout() {
	const location = useLocation();

	return (
		<div className="flex min-h-screen flex-col justify-between">
			<Header />
			<main className="flex flex-1">
				<div className="w-full">
					<Outlet />
				</div>
			</main>
			{location.pathname !== "/contacts" && (
				<div className="flex">
					<div className="h-170.5 w-1/2 bg-zinc-950" />
					<ContactForm />
				</div>
			)}
			<Footer />
		</div>
	);
}
