import { SeoGenerator } from "../components/SeoGenerator";

export function SeoPage() {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-brand-bg text-brand-navy flex-grow">
      <div className="max-w-[1400px] mx-auto">
        <SeoGenerator />
      </div>
    </div>
  );
}
