import SectionHead from '@/components/SectionHead';

export default function Process({ process }) {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <SectionHead eyebrow={process.eyebrow} title={process.heading} copy={process.text} split />
        <div className="stamp-visual">
          <img src={process.image} alt={process.imageAlt} loading="lazy" />
          <div className="stamp">
            <strong>{process.stampTitle}</strong>
            <span>{process.stampText}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
