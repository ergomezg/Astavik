import { notFound } from 'next/navigation';
import { getBikeBySlug, getAllBikeSlugs } from '@/data/bike-products';
import { BikeDetailPageContent } from '@/components/pdp/BikeDetailPageContent';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBikeSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const bike = getBikeBySlug(slug);
  if (!bike) return { title: 'Bicicleta no encontrada | ASTÄVIK' };

  return {
    title: `${bike.name} 2025 | ASTÄVIK Performance Lab`,
    description: `${bike.subtitle}. Cuadro ${bike.frameMatrix}, transmisión ${bike.quickTelemetry.drivetrain}, peso verificado ${bike.quickTelemetry.weightKg} kg.`,
  };
}

export default async function BikeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const bike = getBikeBySlug(slug);

  if (!bike) {
    notFound();
  }

  return <BikeDetailPageContent product={bike} />;
}
