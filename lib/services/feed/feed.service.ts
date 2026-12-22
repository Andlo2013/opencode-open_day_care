import type { FeedData } from "@/lib/types/feed/feed.types";

export interface FeedService {
  getFeedData(): Promise<FeedData>;
}
