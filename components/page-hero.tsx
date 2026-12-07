import type { ReactNode } from "react";
import { Dust, Spotlight, Words } from "./fx";
import { Photo } from "./photo";
import { MotionToggle } from "./motion";

/**
 * An inner page's first screen, as on the demo (../site/components/page-hero.tsx): the photo fades in
 * under a navy scrim, a beam of gold light sweeps in, motes drift, and the client's title rises word by
 * word over its line. One change from the demo: the photo does not zoom as it settles, since the client
 * asked for no magnifying effects.
 */
export function PageHero({
  title,
  sub,
  photo,
  media,
  children,
}: {
  title: string;
  sub: ReactNode;
  photo?: string;
  /** Replaces the photo, e.g. the 3D wall on Business Verticals; the title then centres on it. */
  media?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className={`page-hero${media ? " page-hero--wall" : ""}`} aria-labelledby="page-title" data-loop>
      <div className="page-hero__media">{media ?? (photo && <Photo file={photo} sizes="100vw" eager />)}</div>
      <Spotlight />
      <Dust count={14} />
      <div className="container page-hero__content">
        <h1 id="page-title">
          <Words text={title} />
        </h1>
        <p className="page-hero__sub">{sub}</p>
        {children && <div className="hero__actions page-hero__actions">{children}</div>}
      </div>
      <div className="hero__foot page-hero__foot">
        <div className="container">
          <MotionToggle />
        </div>
      </div>
    </section>
  );
}
