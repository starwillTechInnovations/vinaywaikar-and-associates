export default function PageBanner({ eyebrow, title, lead }) {
  return (
    <section className="page-banner">
      <div className="container">
        <span className="eyebrow eyebrow-dark">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>{eyebrow}</span>
        </span>
        <h1 id="main-heading" tabIndex={-1} className="page-banner-title">
          {title}
        </h1>
        <p className="page-banner-lead">{lead}</p>
      </div>
    </section>
  );
}
