import { formatNumber } from "../utils/format";

export default function Statistics({ statistics }) {
  return (
    <section className="stats">
      <h2>Statistiques</h2>
      <dl>
        <div>
          <dt>Vues</dt>
          <dd>{formatNumber(statistics.viewCount)} vues</dd>
        </div>
        <div>
          <dt>J'aime</dt>
          <dd>{formatNumber(statistics.likeCount)}</dd>
        </div>
        <div>
          <dt>Commentaires</dt>
          <dd>{formatNumber(statistics.commentCount)}</dd>
        </div>
      </dl>
    </section>
  );
}
