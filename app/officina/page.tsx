import { OfficinaCatalog, officinaCatalogMetadata } from "../officina-catalog";

export const metadata = officinaCatalogMetadata();

export default function Page() {
  return <OfficinaCatalog />;
}
