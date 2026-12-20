import { formatDate } from "../utils/format";

export default function VideoPlayer({ snippet }) {
  const thumb =
    snippet.thumbnails.maxres ||
    snippet.thumbnails.high ||
    snippet.thumbnails.medium ||
    snippet.thumbnails.default;

  return (
    <section className="video">
      <img className="video__thumb" src={thumb.url} alt={snippet.title} />
      <p className="video__date">
        Publiée le {formatDate(snippet.publishedAt)}
      </p>
      <h1 className="video__title">{snippet.title}</h1>
    </section>
  );
}
