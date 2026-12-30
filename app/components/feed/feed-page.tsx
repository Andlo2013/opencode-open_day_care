import type { FeedData } from "@/lib/types/feed/feed.types";
import { FeedHeader } from "@/app/components/feed/feed-header";
import { PostCard } from "@/app/components/feed/post-card";
import { PostComposer } from "@/app/components/feed/post-composer";

interface FeedPageProps {
  feedData: FeedData;
}

export function FeedPage({ feedData }: FeedPageProps) {
  const { room, currentUser, dateLabel, sectionLabel, posts } = feedData;

  return (
    <div className="mx-auto w-full max-w-[760px] px-10 pb-20 pt-[34px]">
      <FeedHeader
        roomName={room.name}
        currentUserFirstName={currentUser.firstName}
        childrenCount={room.childrenCount}
        dateLabel={dateLabel}
      />

      <PostComposer currentUserInitials={currentUser.initials} />

      <div className="mb-[14px] flex items-center gap-[14px]">
        <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-[#8A7C6D]">
          {sectionLabel}
        </span>
        <span className="h-px flex-1 bg-border-muted" />
      </div>

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
