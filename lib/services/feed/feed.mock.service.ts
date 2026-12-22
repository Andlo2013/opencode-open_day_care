import type { FeedService } from "@/lib/services/feed/feed.service";
import type { FeedData } from "@/lib/types/feed/feed.types";

const feedData: FeedData = {
  room: {
    id: "room-soles",
    name: "Sala Soles",
    childrenCount: 12,
  },
  currentUser: {
    id: "user-caro",
    firstName: "Caro",
    fullName: "Caro Giménez",
    roleLabel: "Maestra · Soles",
    initials: "C",
  },
  dateLabel: "martes 17 jun",
  sectionLabel: "PUBLICADO HOY",
  posts: [
    {
      id: "post-achievement-mateo",
      type: "achievement",
      author: {
        id: "child-mateo",
        name: "Mateo",
        initials: "M",
        avatarKind: "child",
      },
      publishedAtLabel: "14:20",
      publishedByCurrentUser: true,
      audienceLabel: "familia de Mateo",
      body: "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
      likesCount: 3,
      commentsCount: 1,
    },
    {
      id: "post-activity-mateo",
      type: "activity",
      author: {
        id: "child-mateo",
        name: "Mateo",
        initials: "M",
        avatarKind: "child",
      },
      publishedAtLabel: "09:40",
      publishedByCurrentUser: true,
      audienceLabel: "familia de Mateo",
      body: "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
      photo: {
        caption: "Foto · pintando con témperas",
        kind: "placeholder",
      },
      likesCount: 5,
      commentsCount: 2,
    },
    {
      id: "post-announcement-general",
      type: "announcement",
      author: {
        id: "announcement-general",
        name: "Anuncio general",
        initials: "",
        avatarKind: "announcement",
      },
      publishedAtLabel: "07:50",
      publishedByCurrentUser: true,
      audienceLabel: "toda la sala",
      body: "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
      likesCount: 8,
      commentsCount: 0,
    },
  ],
};

export const feedMockService: FeedService = {
  async getFeedData(): Promise<FeedData> {
    return feedData;
  },
};
