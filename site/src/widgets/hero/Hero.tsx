import { Film } from '@/features/film';
import { InstallCommand } from '@/features/install-command';
import { LANDING, SITE, onSite } from '@/shared/config';
import { rich } from '@/shared/lib/rich';
import { Action, Picture } from '@/shared/ui';
import './Hero.css';

/** The landing, one screen: what the product is on the left, a real run of it (or a picture of
 *  it) on the right. */
export function Hero() {
  const { title, lede, links, under, film, shot } = LANDING.hero;
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <h1>
          {title.before && <>{title.before} </>}
          {title.chip && (
            <>
              <span className="hero-lead">
                <span className="hero-chip">{title.chip}</span>
                {title.after}
              </span>{' '}
            </>
          )}
          {title.rest}
        </h1>
        <p className="lede">{rich(lede)}</p>
        {links?.length ? (
          <p className="hero-links">
            {links.map((link, at) => (
              <Action key={link.href} href={onSite(link.href)} filled={at === 0}>
                {link.label}
              </Action>
            ))}
          </p>
        ) : (
          <InstallCommand tabs={SITE.install} />
        )}
        {under && <p className="hero-under">{rich(under)}</p>}
      </div>
      {shot ? (
        <figure className="hero-demo hero-shot">
          <Picture {...shot} src={onSite(shot.src)} dark={shot.dark ? onSite(shot.dark) : undefined} eager />
        </figure>
      ) : (
        film && (
          <figure className="hero-demo">
            <Film src={onSite(film.src)} label={film.label} />
          </figure>
        )
      )}
    </section>
  );
}
