import { getAlgorithm, getAllSlugs } from "@/data/algorithms";
import AlgorithmPage from "@/components/algorithm/AlgorithmPage";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const algorithm = await getAlgorithm(params.slug);
  if (!algorithm) return { title: "Not Found" };
  return {
    title: `${algorithm.name} - AlgoLearn`,
    description: algorithm.description,
  };
}

export default async function AlgorithmPageRoute({
  params,
}: {
  params: { slug: string };
}) {
  const algorithm = await getAlgorithm(params.slug);

  if (!algorithm) {
    notFound();
  }

  return <AlgorithmPage algorithm={algorithm} />;
}
