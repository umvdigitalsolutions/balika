import Image from "next/image";
import Link from "next/link";
import { collections } from "./data";

export default function CollectionsPage() {
  const entries = Object.entries(collections);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold mb-8">Collections</h1>

      <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {entries.map(([id, c]) => (
          <article key={id} className="overflow-hidden rounded-lg bg-white shadow-sm">
            <Link href={`/collections/${id}`} className="block">
              <div className="h-48 w-full relative">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="text-lg font-medium">{c.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{c.description}</p>
              </div>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}