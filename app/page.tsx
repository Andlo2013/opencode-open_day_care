import { FeedPage } from "@/app/components/feed/feed-page";
import { feedMockService } from "@/lib/services/feed/feed.mock.service";

export default async function Home() {
  const feedData = await feedMockService.getFeedData();

  return <FeedPage feedData={feedData} />;
}

