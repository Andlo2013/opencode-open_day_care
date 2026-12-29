import { KidsPage } from "@/app/components/kids/kids-page";
import { kidsMockService } from "@/lib/services/kids/kids.mock.service";

export default async function KidsRoutePage() {
  const kidsListData = await kidsMockService.getKidsListData();

  return <KidsPage kidsListData={kidsListData} />;
}
