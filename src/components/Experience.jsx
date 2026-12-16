import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">02. experience</span>
          <h2 className="section-title">Where I've worked</h2>
        </div>

        <div className="timeline">
          {experience.map((e) => (
            <div key={e.company} className="timeline__item reveal">
              <span className="timeline__dot" />
              <div className="timeline__content exp__content">
                <span className="timeline__period">
                  {e.period}
                  {e.location ? ` · ${e.location}` : ""}
                </span>
                <h3 className="timeline__degree">
                  {e.role} <span className="exp__at">@</span>{" "}
                  {e.link ? (
                    <a
                      href={e.link}
                      target="_blank"
                      rel="noreferrer"
                      className="exp__company"
                    >
                      {e.company}
                    </a>
                  ) : (
                    <span className="exp__company">{e.company}</span>
                  )}
                </h3>

                <ul className="card__highlights exp__highlights">
                  {e.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>

                <div className="card__tech">
                  {e.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
