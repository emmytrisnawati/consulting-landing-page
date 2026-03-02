import { ReactNode } from "react";
import Footer from "@/components/ui/Footer";
import Navbar from "@/components/ui/Navbar";

interface PageBaseProps {
	children: ReactNode;
}

export default function PageBase(props: PageBaseProps) {
	const { children } = props;

	return (
		<div className="min-h-screen flex flex-col">
			<Navbar />
			<main className="flex-1">
				{children}
			</main>
			<Footer />
		</div>
	);
}
