import IndustryCard from "@/components/IndustryCard";
import SectionHeader from "@/components/SectionHeader";
import { getAllIndustries } from "@/lib/data";

export const metadata = {
  title: "Industries — BursaPulse",
};

export default function IndustriesPage() {
  const industries = getAllIndustries();

  return (
    <div className="py-10 pb-16">
      <SectionHeader title="Industries" count={industries.length} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {industries.map((industry) => (
          <IndustryCard key={industry.slug} industry={industry} />
        ))}
      </div>
    </div>
  );
}
