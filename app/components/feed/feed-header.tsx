interface FeedHeaderProps {
  roomName: string;
  currentUserFirstName: string;
  childrenCount: number;
  dateLabel: string;
}

export function FeedHeader({
  roomName,
  currentUserFirstName,
  childrenCount,
  dateLabel,
}: FeedHeaderProps) {
  return (
    <div className="mb-6">
      <div className="mb-1 text-[12.5px] font-extrabold tracking-[0.8px] text-coral-strong">
        GUARDERÍA · {roomName.toUpperCase()}
      </div>
      <h1 className="m-0 font-fredoka text-[30px] font-semibold text-foreground">
        Buenas, {currentUserFirstName}
      </h1>
      <p className="m-0 mt-[5px] text-[14.5px] text-muted">
        {childrenCount} niños · {dateLabel}
      </p>
    </div>
  );
}
