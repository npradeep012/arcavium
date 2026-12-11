/** Eyebrow + big serif title, with optional copy on the right. */
export default function SectionHead({ eyebrow, title, copy, split = false, as: Tag = 'h2' }) {
  return (
    <div className={`section-head${split ? ' split' : ''}`}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Tag className="section-title">{title}</Tag>
      </div>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}
