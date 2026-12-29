import { notFound } from "next/navigation";
import { KidProfilePage } from "@/app/components/kids/kid-profile-page";
import { kidsMockService } from "@/lib/services/kids/kids.mock.service";

export async function generateStaticParams() {
  const kidsListData = await kidsMockService.getKidsListData();
  return kidsListData.kids.map((kid) => ({ id: kid.id }));
}

export default async function KidProfileRoutePage({
  params,
}: PageProps<"/kids/[id]">) {
  const { id } = await params;
  const kid = await kidsMockService.getKidProfileById(id);

  if (!kid) {
    notFound();
  }

  return <KidProfilePage kid={kid} />;
}
