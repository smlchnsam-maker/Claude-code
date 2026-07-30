import DigestCard from "@/components/DigestCard";
import SectionHeader from "@/components/SectionHeader";
import { getAllDigests } from "@/lib/data";

export const metadata = {
  title: "Reports — BursaPulse",
};

export default function ReportsPage() {
  const digests = getAllDigests();

  return (
    <div className="py-10 pb-16">
      <SectionHeader title="All Digests" count={digests.length} />
      <div>
        {digests.map((digest) => (
          <DigestCard key={digest.slug} digest={digest} />
        ))}
      </div>
    </div>
  );
}
