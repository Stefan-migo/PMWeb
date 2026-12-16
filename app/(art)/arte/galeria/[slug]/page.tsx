import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Palette } from "lucide-react";
import {
  getArteWorkDetail,
  getArteWorkDetails,
  getArteWorkSlugs,
} from "@/app/_lib/arte/arte-source";
import { ImageLightbox } from "@/app/_components/shared/ImageLightbox";
import { Reveal } from "@/app/_components/shared/Reveal";
import { getArteWorkDetailCopy } from "@/app/_lib/arte/arte-pages";

export async function generateStaticParams() {
  const slugs = await getArteWorkSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = await getArteWorkDetail(slug);

  if (!work) {
    return { title: "Obra no encontrada" };
  }

  const description =
    work.description || `${work.title} — ${work.medium || "Arte visual"}`;

  return {
    title: work.title,
    description,
    openGraph: {
      title: `${work.title} | PajaroMaca`,
      description,
      images: [{ url: work.src }],
    },
  };
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [work, copy] = await Promise.all([
    getArteWorkDetail(slug),
    getArteWorkDetailCopy().catch(() => null),
  ]);

  if (!work) {
    return (
      <div className="py-24 px-4 text-center">
        <h1 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold mb-4">
          {copy?.notFoundTitle || "Obra no encontrada"}
        </h1>
        <Link href="/arte/galeria" className="text-[#78716c] hover:text-[#1c1917] transition-colors">
          {copy?.notFoundBackLabel || "Volver a la galería"}
        </Link>
      </div>
    );
  }

  const relatedWorks = (await getArteWorkDetails())
    .filter((candidate) => candidate.slug !== work.slug)
    .slice(0, 4);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <Link
            href="/arte/galeria"
            className="inline-flex items-center gap-2 text-[#78716c] hover:text-[#1c1917] transition-colors mb-8 focus-visible:outline-2 focus-visible:outline-[#1c1917] focus-visible:outline-offset-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {copy?.backLabel || "Volver a la galería"}
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-[4/3] bg-white border border-[#e7e5e4] rounded-xl overflow-hidden">
              <ImageLightbox
                images={[{ src: work.src, alt: work.alt }]}
                variant="art"
              />
            </div>

            <div>
              <h1 className="font-[family-name:var(--font-cormorant)] text-3xl lg:text-4xl font-semibold mb-4">
                {work.title}
              </h1>

              <div className="space-y-4 mb-8">
                {work.medium && (
                  <div className="flex items-center gap-3 text-[#78716c]">
                    <Palette className="w-4 h-4" aria-hidden="true" />
                    <span>{work.medium}</span>
                  </div>
                )}
                {work.year && (
                  <div className="flex items-center gap-3 text-[#78716c]">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>{work.year}</span>
                  </div>
                )}
              </div>

              {work.description && (
                <p className="text-[#78716c] leading-relaxed mb-8">
                  {work.description}
                </p>
              )}
            </div>
          </div>
        </Reveal>

        {relatedWorks.length > 0 && (
          <Reveal delay={0.2}>
            <div className="mt-16">
              <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold mb-6">
                {copy?.relatedHeading || "Obras Relacionadas"}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedWorks.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/arte/galeria/${related.slug}`}
                    className="block focus-visible:outline-2 focus-visible:outline-[#1c1917] focus-visible:outline-offset-2"
                  >
                    <div className="aspect-square bg-white border border-[#e7e5e4] rounded-lg flex items-center justify-center text-[#e7e5e4] hover:shadow-lg transition-shadow">
                      <span>{related.title}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
