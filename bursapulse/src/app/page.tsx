import FeaturedDigest from "@/components/FeaturedDigest";
import DigestCard from "@/components/DigestCard";
import SectionHeader from "@/components/SectionHeader";
import { getAllDigests, getFeaturedDigest } from "@/lib/data";

export default function Home() {
  const featured = getFeaturedDigest();
  const latest = getAllDigests().filter((d) => d.slug !== featured.slug);

  return (
    <div className="pb-16">
      <FeaturedDigest digest={featured} />

      <section className="pt-10">
        <SectionHeader title="Latest Digests" count={latest.length} />
        <div>
          {latest.map((digest) => (
            <DigestCard key={digest.slug} digest={digest} />
          ))}
        </div>
      </section>
    </div>
  );
}
