import { createBrowserRouter } from "react-router";
import { DefaultLayout } from "../layouts/default";
import { Agreements } from "../pages/agreements";
import { ClinicalAnalyses } from "../pages/clinical-analyses";
import { Contacts } from "../pages/contacts";
import { Dentistry } from "../pages/dentistry";
import { Home } from "../pages/home";
import { HomeServices } from "../pages/home-services";
import { MedicalExams } from "../pages/medical-exams";
import { MedicalSpecialties } from "../pages/medical-specialties";
import { MedicalStaff } from "../pages/medical-staff";
import { NonMedicalSpecialties } from "../pages/non-medical-specialties";
import { Nursing } from "../pages/nursing";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <DefaultLayout />,
		children: [
			{
				path: "/",
				element: <Home />,
			},
			{
				path: "/medical-specialties",
				element: <MedicalSpecialties />,
			},
			{
				path: "/non-medical-specialties",
				element: <NonMedicalSpecialties />,
			},
			{
				path: "/dentistry",
				element: <Dentistry />,
			},
			{
				path: "/clinical-analyses",
				element: <ClinicalAnalyses />,
			},
			{
				path: "/medical-exams",
				element: <MedicalExams />,
			},
			{
				path: "/nursing",
				element: <Nursing />,
			},
			{
				path: "/home-services",
				element: <HomeServices />,
			},
			{
				path: "/medical-staff",
				element: <MedicalStaff />,
			},
			{
				path: "/agreements",
				element: <Agreements />,
			},
			{
				path: "/contacts",
				element: <Contacts />,
			},
		],
	},
]);
