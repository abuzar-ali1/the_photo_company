import { Work } from "../work";
import { EndNote } from "../shared";

export const metadata = {
  title: "Photography portfolio",
  description: "Browse Abdul Muneem’s fashion, portrait, still life and wedding collections. Choose a reference to plan a similar shoot.",
};

export default function PortfolioPage() {
  return (
    <div className="inside">
      <Work page />
      <EndNote title="Like a particular" accent="frame?" />
    </div>
  );
}