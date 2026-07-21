const features = [
  {
    title: "Verified NGO Listings",
    description: "Browse credible organizations and explore their mission, location, and contact details.",
  },
  {
    title: "Volunteer Matching",
    description: "Connect volunteers to causes that align with their skills, interests, and availability.",
  },
  {
    title: "Smart Operations",
    description: "Use data-driven tools to manage outreach, engagement, and impact more effectively.",
  },
];

function Features() {
  return (
    <section className="info-section">
      <div className="section-heading">
        <p className="eyebrow">Key features</p>
        <h2>Everything you need to grow community impact.</h2>
      </div>
      <div className="feature-grid">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Features;
