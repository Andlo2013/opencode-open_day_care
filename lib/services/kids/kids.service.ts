import type { KidProfile, KidsListData } from "@/lib/types/kids/kids.types";

export interface KidsService {
  getKidsListData(): Promise<KidsListData>;
  getKidProfileById(id: string): Promise<KidProfile | null>;
}
