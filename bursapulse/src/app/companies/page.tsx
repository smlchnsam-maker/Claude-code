import CompanyCard from "@/components/CompanyCard";
import SectionHeader from "@/components/SectionHeader";
import { getAllCompanies } from "@/lib/data";

export const metadata = {
  title: "Companies — BursaPulse",
};

export default function CompaniesPage() {
  const companies = getAllCompanies();

  return (
    <div className="py-10 pb-16">
      <SectionHeader title="Companies" count={companies.length} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {companies.map((company) => (
          <CompanyCard key={company.slug} company={company} />
        ))}
      </div>
    </div>
  );
}
