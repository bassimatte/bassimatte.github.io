import { OfficinaCatalog, officinaCatalogMetadata } from "../../officina-catalog";

export const metadata = officinaCatalogMetadata(true);

export default function Page() {
  return <OfficinaCatalog italian />;
}
