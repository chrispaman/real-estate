import { Metadata } from "next";
import { notFound } from "next/navigation";
import { properties } from "@/data/properties";
import { PropertyDetailClient } from "./PropertyDetailClient";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PropertyDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const property = properties.find((p) => p.slug === resolvedParams.slug);

  if (!property) {
    return {
      title: "Property Not Found",
    };
  }

  return {
    title: property.title,
    description: property.description,
    openGraph: {
      title: property.title,
      description: property.description,
      images: property.images.map((img) => ({ url: img })),
      type: "website",
    },
  };
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const resolvedParams = await params;
  const property = properties.find((p) => p.slug === resolvedParams.slug);

  if (!property) {
    notFound();
  }

  return <PropertyDetailClient property={property} />;
}