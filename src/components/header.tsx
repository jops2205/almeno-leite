import { FaChevronDown } from "react-icons/fa6";
import { NavLink, useNavigate } from "react-router";
import logo from "../assets/logo.webp";
import { cn } from "../lib/utils";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "./dropdown-menu";

type NavigationLink = {
	to: string;
	text: string;
};

export function Header() {
	const navigate = useNavigate();

	const navigation: NavigationLink[] = [
		{
			to: "/",
			text: "A Clínica",
		},
		{
			to: "/medical-staff",
			text: "Corpo Clínico",
		},
		{
			to: "/agreements",
			text: "Acordos",
		},
		{
			to: "/contacts",
			text: "Contactos",
		},
	];

	return (
		<header className="flex items-center justify-between px-20 py-6">
			<img src={logo} alt="Clínica Dr. Almeno Vieira Leite" className="w-36" />
			<nav>
				<ul className="flex gap-16">
					{navigation.slice(0, 1).map(({ to, text }) => (
						<li key={to} className="font-medium text-zinc-950 uppercase">
							<NavLink
								to={to}
								className={({ isActive }) => cn(isActive && "text-primary")}>
								{text}
							</NavLink>
						</li>
					))}
					<DropdownMenu>
						<DropdownMenuTrigger>
							<li className="flex items-center gap-2.5 font-medium text-zinc-950 uppercase">
								<span>Serviços</span>
								<FaChevronDown className="-mt-px size-2.5" />
							</li>
						</DropdownMenuTrigger>
						<DropdownMenuContent>
							<DropdownMenuItem
								onSelect={() => navigate("/medical-specialties")}>
								Especialidades Médicas
							</DropdownMenuItem>
							<DropdownMenuItem
								onSelect={() => navigate("/non-medical-specialties")}>
								Especialidades Não Médicas
							</DropdownMenuItem>
							<DropdownMenuItem onSelect={() => navigate("/dentistry")}>
								Medicina Dentária
							</DropdownMenuItem>
							<DropdownMenuItem onSelect={() => navigate("/clinical-analyses")}>
								Análises Clínicas
							</DropdownMenuItem>
							<DropdownMenuItem onSelect={() => navigate("/medical-exams")}>
								Exames Médicos
							</DropdownMenuItem>
							<DropdownMenuItem onSelect={() => navigate("/nursing")}>
								Enfermagem
							</DropdownMenuItem>
							<DropdownMenuItem onSelect={() => navigate("/home-services")}>
								Serviços no Domicílio
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
					{navigation.slice(1, 4).map(({ to, text }) => (
						<li key={to} className="font-medium text-zinc-950 uppercase">
							<NavLink
								to={to}
								className={({ isActive }) => cn(isActive && "text-primary")}>
								{text}
							</NavLink>
						</li>
					))}
					<li>
						<a
							href="#contact-form"
							className="rounded-full bg-primary px-7 py-3.5 text-white transition-colors hover:bg-primary/80">
							Marcar Consulta
						</a>
					</li>
				</ul>
			</nav>
		</header>
	);
}
