import { Studio } from "../studio";
import { Process, EndNote } from "../shared";

export const metadata = {
  title: "Photography & film services",
  description: "Explore fashion campaigns, portrait sessions, product photography, short films and wedding coverage in Lahore.",
};

export default function ServicesPage() {
  return (
    <div className="inside">
      <Studio page />
      <Process />
      <EndNote />
    </div>
  );
}