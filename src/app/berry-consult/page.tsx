import BrandPlaceholder from "@/components/BrandPlaceholder";
import { brands } from "@/lib/brands";

export default function BerryConsultPage() {
  return <BrandPlaceholder brand={brands.find((b) => b.slug === "consult")!} />;
}
