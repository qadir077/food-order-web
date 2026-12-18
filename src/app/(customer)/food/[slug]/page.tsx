import { FoodDetailView } from "@/components/food/FoodDetailView";

export default async function FoodDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <FoodDetailView slug={slug} />;
}
