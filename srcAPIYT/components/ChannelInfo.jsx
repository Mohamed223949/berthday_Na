import { formatCompact } from "../utils/format";

export default function ChannelInfo({ channel }) {
  if (!channel) return null;
  const { snippet, statistics } = channel;
  const avatar = snippet.thumbnails?.default?.url;

  return (
    <div className="channel">
      {avatar ? (
        <img className="channel__avatar" src={avatar} alt="" />
      ) : (
        <div className="channel__avatar" />
      )}
      <div className="channel__text">
        <strong>{snippet.title}</strong>
        <span>
          {statistics.hiddenSubscriberCount
            ? "Abonnés masqués"
            : `${formatCompact(statistics.subscriberCount)} abonnés`}
        </span>
      </div>
      <button type="button" className="channel__subscribe">
        S'abonner
      </button>
    </div>
  );
}
