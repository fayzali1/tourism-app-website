import { TripArt } from '@/components/scene';
import type { Place } from '@/content/site';

/** Homepage place card. `lead` is the large one. */
export function TripCard({ p, lead = false }: { p: Place; lead?: boolean }) {
  return (
    <article className={`trip${lead ? ' trip--lead' : ''}`}>
      <TripArt slug={p.slug} />
      <div className="trip__body">
        {p.note ? <span className="trip__note">{p.note}</span> : null}
        <h3 className="trip__title">{p.title}</h3>
        <p className="trip__summary">{p.summary}</p>
      </div>
    </article>
  );
}
