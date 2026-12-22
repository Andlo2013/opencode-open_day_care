export type PostType = "achievement" | "activity" | "announcement";

export interface Room {
  id: string;
  name: string; // "Sala Soles"
  childrenCount: number;
}

export interface CurrentUser {
  id: string;
  firstName: string; // "Caro"
  fullName: string; // "Caro Giménez"
  roleLabel: string; // "Maestra · Soles"
  initials: string; // "C"
}

export interface PostAuthor {
  id: string;
  name: string; // "Mateo" | "Anuncio general"
  initials: string; // "M" | ""
  avatarKind: "child" | "announcement";
}

export interface PostPhoto {
  caption: string; // "Foto · pintando con témperas"
  kind: "placeholder";
}

export interface Post {
  id: string;
  type: PostType;
  author: PostAuthor;
  publishedAtLabel: string; // "14:20"
  publishedByCurrentUser: boolean;
  audienceLabel: string; // "familia de Mateo" | "toda la sala"
  body: string;
  photo?: PostPhoto;
  likesCount: number;
  commentsCount: number;
}

export interface FeedData {
  room: Room;
  currentUser: CurrentUser;
  dateLabel: string; // "martes 17 jun"
  sectionLabel: string; // "PUBLICADO HOY"
  posts: Post[];
}
