// ─── CV Preview ───────────────────────────────────────────────────────────────
export default function CVPreview({ data }) {
  return (
    <div className="cv-preview">
      <div className="cv-name">{data.name || "Your Name"}</div>
      <div className="cv-contact">
        {[data.email, data.phone, data.location, data.linkedin].filter(Boolean).map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>

      {data.summary && (<><div className="cv-section-title">Professional Summary</div><div className="cv-summary">{data.summary}</div></>)}

      {data.experience?.length > 0 && (
        <><div className="cv-section-title">Work Experience</div>
          {data.experience.map((job, i) => (
            <div className="cv-job" key={i}>
              <div className="cv-job-header">
                <div><span className="cv-job-title">{job.title}</span>{job.company && <span className="cv-job-company"> — {job.company}</span>}</div>
                <span className="cv-job-duration">{job.duration}</span>
              </div>
              <ul className="cv-bullets">{(job.bullets || []).map((b, j) => <li key={j}>{b}</li>)}</ul>
            </div>
          ))}</>
      )}

      {data.education?.length > 0 && (
        <><div className="cv-section-title">Education</div>
          {data.education.map((edu, i) => (
            <div className="cv-edu-row" key={i}>
              <div><div className="cv-edu-degree">{edu.degree}</div><div className="cv-edu-school">{edu.institution}</div></div>
              <div className="cv-edu-year">{edu.year}</div>
            </div>
          ))}</>
      )}

      {data.skills?.length > 0 && (
        <><div className="cv-section-title">Skills</div>
          <div className="cv-skills-wrap">{data.skills.map((s, i) => <span className="cv-skill" key={i}>{s}</span>)}</div></>
      )}

      {data.languages?.length > 0 && (
        <><div className="cv-section-title">Languages</div>
          <div className="cv-lang-grid">
            {data.languages.map((l, i) => (
              <div key={i}><div className="cv-lang-item">{l.language}</div><div className="cv-lang-level">{l.level}</div></div>
            ))}
          </div></>
      )}

      {data.certifications?.length > 0 && (
        <><div className="cv-section-title">Certifications</div>
          <ul className="cv-bullets">{data.certifications.map((c, i) => <li key={i}>{c}</li>)}</ul></>
      )}

      {data.hobbies?.length > 0 && (
        <><div className="cv-section-title">Hobbies & Interests</div>
          <div className="cv-hobbies">{data.hobbies.join("  •  ")}</div></>
      )}

      {data.references?.length > 0 && (
        <><div className="cv-section-title">References</div>
          {data.references[0]?.name?.toLowerCase().includes("available") ? (
            <div className="cv-hobbies">Available upon request</div>
          ) : (
            <div className="cv-ref-grid">
              {data.references.map((r, i) => (
                <div className="cv-ref-item" key={i}>
                  <div className="cv-ref-name">{r.name}</div>
                  {r.title && <div>{r.title}</div>}
                  {r.company && <div>{r.company}</div>}
                  {r.contact && <div style={{ color: "#777" }}>{r.contact}</div>}
                </div>
              ))}
            </div>
          )}</>
      )}
    </div>
  );
}
