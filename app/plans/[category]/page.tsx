import { notFound } from "next/navigation";
import { Packages } from "../../packages";
import { categories } from "../../sessions";

type CategoryPage = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.slice(1).map(({slug}) => ({category: slug}));
}

export const dynamicParams = false;

async function getCategory({ params }: CategoryPage) {
  const { category } = await params;
  return categories.find(item => item.slug === category) ?? notFound();
}

export async function generateMetadata(props: CategoryPage) {
  const category = await getCategory(props);
  return {
    title: category.name + " · Shoot plans",
    description: "Compare " + category.name.toLowerCase() + " packages in Lahore, choose your coverage and ask the studio for a custom quote.",
  };
}

export default async function PlanCategoryPage(props: CategoryPage) {
  return <Packages category={await getCategory(props)} />;
}