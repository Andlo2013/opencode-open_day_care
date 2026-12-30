export type KidBadgeTone = "danger" | "pink";

export interface KidBadge {
  label: string; // "MANÍ" | "VINCULAR" | "LACTOSA"
  tone: KidBadgeTone;
}

export interface KidListItem {
  id: string; // GUID
  fullName: string; // "Mateo Fernández"
  ageLabel: string; // "3 años"
  guardiansLabel: string; // "2 padres vinculados" | "1 padre vinculado" | "sin padres vinculados"
  initials: string; // "M"
  avatarBackgroundColor: string; // "#A9D9E8"
  avatarTextColor: string; // "#1F7A93"
  badge?: KidBadge; // ausente => mostrar chevron
}

export interface KidsListData {
  roomName: string; // "Sala Soles"
  roomLabel: string; // "SALA SOLES"
  kidsCountLabel: string; // "8 niños"
  kids: KidListItem[];
}

export interface KidAlert {
  title: string; // "Alergias y notas"
  description: string;
}

export interface KidInfoField {
  label: string; // "Fecha de nacimiento" | "Sala" | "Ingreso"
  value: string;
}

export type GuardianStatus = "active" | "pending";

export interface KidGuardian {
  id: string;
  fullName: string;
  relationLabel: string; // "Mamá · activa" | "Papá · invitación enviada"
  initials: string;
  avatarBackgroundColor: string;
  status: GuardianStatus;
  statusLabel: string; // "ACTIVA" | "PENDIENTE"
}

export interface KidProfile {
  id: string; // GUID
  fullName: string;
  ageLabel: string; // "3 años"
  roomName: string; // "Sala Soles"
  initials: string;
  avatarBackgroundColor: string;
  avatarTextColor: string;
  alert?: KidAlert;
  infoFields: KidInfoField[];
  guardians: KidGuardian[];
}
