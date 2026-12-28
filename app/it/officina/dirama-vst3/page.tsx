import { dirama } from "../../../officina-vst3-products";
import { Vst3ProductPage, vst3Metadata } from "../../../vst3-product-page";

export const metadata = vst3Metadata(dirama, true);

export default function Page() {
  return <Vst3ProductPage product={dirama} italian />;
}
