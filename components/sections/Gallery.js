import Shot from '@/components/Shot';
import { SecHead } from '@/components/ui';
import { gallery } from '@/lib/content';

export default function Gallery() {
  return (
    <section id="gallery" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SecHead
          eyebrow="Gallery"
          title={
            <>
              Evangadi Forum, <em>up close</em>
            </>
          }
          lead="More screens from the featured project. Click any screen to view it at full size."
        />
        <div className="gallery">
          {gallery.map((g) => (
            <figure key={g.caption} className="reveal">
              <Shot img={g.img} alt={g.caption} caption={g.caption} sizes="(max-width: 640px) 100vw, 400px" />
              <figcaption>
                {g.caption} <span>{g.path}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
