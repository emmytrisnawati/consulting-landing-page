import HeroBanner from "./fragments/HeroBanner";
import About from "./fragments/About";
import Services from "./fragments/Services";
import Process from "./fragments/Process";
import Benefits from "./fragments/Benefits";
import Testimonial from "./fragments/Testimonial";
import Pricing from "./fragments/Pricing";
import Final from "./fragments/Final";
import Client from "./fragments/Client";

export default function Home() {
	return (
		<>
			<HeroBanner />
			<Client />
			<About />
			<Services />
			<Process />
			<Benefits />
			<Testimonial />
			<Pricing />
			<Final />
		</>
	);
}
