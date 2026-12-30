import type { KidsService } from "@/lib/services/kids/kids.service";
import type { KidProfile, KidsListData } from "@/lib/types/kids/kids.types";

const mateoProfile: KidProfile = {
  id: "8f14e45f-ceea-4a0e-8f15-5b2f5a1c2d01",
  fullName: "Mateo Fernández",
  ageLabel: "3 años",
  roomName: "Sala Soles",
  initials: "M",
  avatarBackgroundColor: "#A9D9E8",
  avatarTextColor: "#1F7A93",
  alert: {
    title: "Alergias y notas",
    description:
      "Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.",
  },
  infoFields: [
    { label: "Fecha de nacimiento", value: "12 mar 2022" },
    { label: "Sala", value: "Soles" },
    { label: "Ingreso", value: "feb 2025" },
  ],
  guardians: [
    {
      id: "guardian-lucia-fernandez",
      fullName: "Lucía Fernández",
      relationLabel: "Mamá · activa",
      initials: "L",
      avatarBackgroundColor: "#C9B6E8",
      status: "active",
      statusLabel: "ACTIVA",
    },
    {
      id: "guardian-diego-fernandez",
      fullName: "Diego Fernández",
      relationLabel: "Papá · invitación enviada",
      initials: "D",
      avatarBackgroundColor: "#A9C7E8",
      status: "pending",
      statusLabel: "PENDIENTE",
    },
  ],
};

const sofiaProfile: KidProfile = {
  id: "8f14e45f-ceea-4a0e-8f15-5b2f5a1c2d02",
  fullName: "Sofía Méndez",
  ageLabel: "2 años",
  roomName: "Sala Soles",
  initials: "S",
  avatarBackgroundColor: "#F4B8CC",
  avatarTextColor: "#C44A7A",
  infoFields: [
    { label: "Fecha de nacimiento", value: "4 sep 2023" },
    { label: "Sala", value: "Soles" },
    { label: "Ingreso", value: "mar 2025" },
  ],
  guardians: [
    {
      id: "guardian-mariana-mendez",
      fullName: "Mariana Méndez",
      relationLabel: "Mamá · activa",
      initials: "M",
      avatarBackgroundColor: "#F4B8CC",
      status: "active",
      statusLabel: "ACTIVA",
    },
  ],
};

const benjaminProfile: KidProfile = {
  id: "8f14e45f-ceea-4a0e-8f15-5b2f5a1c2d03",
  fullName: "Benjamín Ruiz",
  ageLabel: "3 años",
  roomName: "Sala Soles",
  initials: "B",
  avatarBackgroundColor: "#B9DEC4",
  avatarTextColor: "#3E8B62",
  infoFields: [
    { label: "Fecha de nacimiento", value: "28 ene 2022" },
    { label: "Sala", value: "Soles" },
    { label: "Ingreso", value: "feb 2025" },
  ],
  guardians: [
    {
      id: "guardian-carla-ruiz",
      fullName: "Carla Ruiz",
      relationLabel: "Mamá · activa",
      initials: "C",
      avatarBackgroundColor: "#B9DEC4",
      status: "active",
      statusLabel: "ACTIVA",
    },
    {
      id: "guardian-martin-ruiz",
      fullName: "Martín Ruiz",
      relationLabel: "Papá · activo",
      initials: "M",
      avatarBackgroundColor: "#A9D9E8",
      status: "active",
      statusLabel: "ACTIVA",
    },
  ],
};

const valentinaProfile: KidProfile = {
  id: "8f14e45f-ceea-4a0e-8f15-5b2f5a1c2d04",
  fullName: "Valentina Soto",
  ageLabel: "2 años",
  roomName: "Sala Soles",
  initials: "V",
  avatarBackgroundColor: "#F4DC8E",
  avatarTextColor: "#9A7B1E",
  infoFields: [
    { label: "Fecha de nacimiento", value: "15 nov 2023" },
    { label: "Sala", value: "Soles" },
    { label: "Ingreso", value: "abr 2025" },
  ],
  guardians: [],
};

const tomasProfile: KidProfile = {
  id: "8f14e45f-ceea-4a0e-8f15-5b2f5a1c2d05",
  fullName: "Tomás Díaz",
  ageLabel: "3 años",
  roomName: "Sala Soles",
  initials: "T",
  avatarBackgroundColor: "#C9B6E8",
  avatarTextColor: "#7B5FC0",
  alert: {
    title: "Alergias y notas",
    description: "Intolerancia a la lactosa. Ofrecer alternativas sin lácteos.",
  },
  infoFields: [
    { label: "Fecha de nacimiento", value: "7 may 2022" },
    { label: "Sala", value: "Soles" },
    { label: "Ingreso", value: "feb 2025" },
  ],
  guardians: [
    {
      id: "guardian-paula-diaz",
      fullName: "Paula Díaz",
      relationLabel: "Mamá · activa",
      initials: "P",
      avatarBackgroundColor: "#C9B6E8",
      status: "active",
      statusLabel: "ACTIVA",
    },
  ],
};

const emmaProfile: KidProfile = {
  id: "8f14e45f-ceea-4a0e-8f15-5b2f5a1c2d06",
  fullName: "Emma Castro",
  ageLabel: "2 años",
  roomName: "Sala Soles",
  initials: "E",
  avatarBackgroundColor: "#F4B8CC",
  avatarTextColor: "#C44A7A",
  infoFields: [
    { label: "Fecha de nacimiento", value: "22 ago 2023" },
    { label: "Sala", value: "Soles" },
    { label: "Ingreso", value: "mar 2025" },
  ],
  guardians: [
    {
      id: "guardian-julieta-castro",
      fullName: "Julieta Castro",
      relationLabel: "Mamá · activa",
      initials: "J",
      avatarBackgroundColor: "#F4DC8E",
      status: "active",
      statusLabel: "ACTIVA",
    },
  ],
};

const lucasProfile: KidProfile = {
  id: "8f14e45f-ceea-4a0e-8f15-5b2f5a1c2d07",
  fullName: "Lucas Romero",
  ageLabel: "3 años",
  roomName: "Sala Soles",
  initials: "L",
  avatarBackgroundColor: "#A9D9E8",
  avatarTextColor: "#1F7A93",
  infoFields: [
    { label: "Fecha de nacimiento", value: "3 feb 2022" },
    { label: "Sala", value: "Soles" },
    { label: "Ingreso", value: "feb 2025" },
  ],
  guardians: [
    {
      id: "guardian-soledad-romero",
      fullName: "Soledad Romero",
      relationLabel: "Mamá · activa",
      initials: "S",
      avatarBackgroundColor: "#A9D9E8",
      status: "active",
      statusLabel: "ACTIVA",
    },
  ],
};

const oliviaProfile: KidProfile = {
  id: "8f14e45f-ceea-4a0e-8f15-5b2f5a1c2d08",
  fullName: "Olivia Vega",
  ageLabel: "2 años",
  roomName: "Sala Soles",
  initials: "O",
  avatarBackgroundColor: "#B9DEC4",
  avatarTextColor: "#3E8B62",
  infoFields: [
    { label: "Fecha de nacimiento", value: "19 oct 2023" },
    { label: "Sala", value: "Soles" },
    { label: "Ingreso", value: "abr 2025" },
  ],
  guardians: [
    {
      id: "guardian-florencia-vega",
      fullName: "Florencia Vega",
      relationLabel: "Mamá · activa",
      initials: "F",
      avatarBackgroundColor: "#B9DEC4",
      status: "active",
      statusLabel: "ACTIVA",
    },
  ],
};

const kidProfiles: KidProfile[] = [
  mateoProfile,
  sofiaProfile,
  benjaminProfile,
  valentinaProfile,
  tomasProfile,
  emmaProfile,
  lucasProfile,
  oliviaProfile,
];

const kidsListData: KidsListData = {
  roomName: "Sala Soles",
  roomLabel: "SALA SOLES",
  kidsCountLabel: "8 niños",
  kids: [
    {
      id: mateoProfile.id,
      fullName: mateoProfile.fullName,
      ageLabel: mateoProfile.ageLabel,
      guardiansLabel: "2 padres vinculados",
      initials: mateoProfile.initials,
      avatarBackgroundColor: mateoProfile.avatarBackgroundColor,
      avatarTextColor: mateoProfile.avatarTextColor,
      badge: { label: "MANÍ", tone: "danger" },
    },
    {
      id: sofiaProfile.id,
      fullName: sofiaProfile.fullName,
      ageLabel: sofiaProfile.ageLabel,
      guardiansLabel: "1 padre vinculado",
      initials: sofiaProfile.initials,
      avatarBackgroundColor: sofiaProfile.avatarBackgroundColor,
      avatarTextColor: sofiaProfile.avatarTextColor,
    },
    {
      id: benjaminProfile.id,
      fullName: benjaminProfile.fullName,
      ageLabel: benjaminProfile.ageLabel,
      guardiansLabel: "2 padres vinculados",
      initials: benjaminProfile.initials,
      avatarBackgroundColor: benjaminProfile.avatarBackgroundColor,
      avatarTextColor: benjaminProfile.avatarTextColor,
    },
    {
      id: valentinaProfile.id,
      fullName: valentinaProfile.fullName,
      ageLabel: valentinaProfile.ageLabel,
      guardiansLabel: "sin padres vinculados",
      initials: valentinaProfile.initials,
      avatarBackgroundColor: valentinaProfile.avatarBackgroundColor,
      avatarTextColor: valentinaProfile.avatarTextColor,
      badge: { label: "VINCULAR", tone: "pink" },
    },
    {
      id: tomasProfile.id,
      fullName: tomasProfile.fullName,
      ageLabel: tomasProfile.ageLabel,
      guardiansLabel: "1 padre vinculado",
      initials: tomasProfile.initials,
      avatarBackgroundColor: tomasProfile.avatarBackgroundColor,
      avatarTextColor: tomasProfile.avatarTextColor,
      badge: { label: "LACTOSA", tone: "danger" },
    },
    {
      id: emmaProfile.id,
      fullName: emmaProfile.fullName,
      ageLabel: emmaProfile.ageLabel,
      guardiansLabel: "1 padre vinculado",
      initials: emmaProfile.initials,
      avatarBackgroundColor: emmaProfile.avatarBackgroundColor,
      avatarTextColor: emmaProfile.avatarTextColor,
    },
    {
      id: lucasProfile.id,
      fullName: lucasProfile.fullName,
      ageLabel: lucasProfile.ageLabel,
      guardiansLabel: "1 padre vinculado",
      initials: lucasProfile.initials,
      avatarBackgroundColor: lucasProfile.avatarBackgroundColor,
      avatarTextColor: lucasProfile.avatarTextColor,
    },
    {
      id: oliviaProfile.id,
      fullName: oliviaProfile.fullName,
      ageLabel: oliviaProfile.ageLabel,
      guardiansLabel: "1 padre vinculado",
      initials: oliviaProfile.initials,
      avatarBackgroundColor: oliviaProfile.avatarBackgroundColor,
      avatarTextColor: oliviaProfile.avatarTextColor,
    },
  ],
};

export const kidsMockService: KidsService = {
  async getKidsListData(): Promise<KidsListData> {
    return kidsListData;
  },

  async getKidProfileById(id: string): Promise<KidProfile | null> {
    return kidProfiles.find((kid) => kid.id === id) ?? null;
  },
};
