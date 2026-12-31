import { Packages } from "../packages";
import { categories } from "../sessions";

export const metadata = {
  title: "Shoot plans & custom quotes",
  description: "Compare portrait, fashion, product, film and event packages in Lahore, then request a custom quote from Abdul Muneem.",
};

export default function PlansPage() {
  return <Packages category={categories[0]} />;
}