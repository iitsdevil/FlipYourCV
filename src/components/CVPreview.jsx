import { isArabicCV, labelsFor, isOnRequest } from "../lib/cvLabels.js";

// ─── CV Preview ───────────────────────────────────────────────────────────────
export default function CVPreview({ data }) {
  const labels = labelsFor(data);
  const rtl = isArabicCV(data);
  return (
    <div className="cv-preview" dir={rtl ? "rtl" : "ltr"} lang={rtl ? "ar" : undefined}>
      <div className="cv-name">{data.name || labels.noName}</div>
      <div className="cv-contact">
        {[data.email, data.phone, data.location, data.linkedin].filter(Boolean).map((c, i) => (
          <span key={i}><bdi>{c}</bdi></span>
        ))}
      </div>

      {data.summary && (<><div className="cv-section-title">{labels.summary}</div><div className="cv-summary">{data.summary}</div></>)}

      {data.experience?.length > 0 && (
        <><div className="cv-section-title">{labels.experience}</div>
          {data.experience.map((job, i) => (
            <div className="cv-job" key={i}>
              <div className="cv-job-header">
                <div><span className="cv-job-title">{job.title}</span>{job.company && <span className="cv-job-company"> — {job.company}</span>}</div>
                <span className="cv-job-duration" dir="auto">{job.duration}</span>
              </div>
              <ul className="cv-bullets">{(job.bullets || []).map((b, j) => <li key={j}>{b}</li>)}</ul>
            </div>
          ))}</>
      )}

      {data.education?.length > 0 && (
        <><div className="cv-section-title">{labels.education}</div>
          {data.education.map((edu, i) => (
            <div className="cv-edu-row" key={i}>
              <div><div className="cv-edu-degree">{edu.degree}</div><div className="cv-edu-school">{edu.institution}</div></div>
              <div className="cv-edu-year">{edu.year}</div>
            </div>
          ))}</>
      )}

      {data.skills?.length > 0 && (
        <><div className="cv-section-title">{labels.skills}</div>
          <div className="cv-skills-wrap">{data.skills.map((s, i) => <span className="cv-skill" key={i}>{s}</span>)}</div></>
      )}

      {data.languages?.length > 0 && (
        <><div className="cv-section-title">{labels.languages}</div>
          <div className="cv-lang-grid">
            {data.languages.map((l, i) => (
              <div key={i}><div className="cv-lang-item">{l.language}</div><div className="cv-lang-level">{l.level}</div></div>
            ))}
          </div></>
      )}

      {data.certifications?.length > 0 && (
        <><div className="cv-section-title">{labels.certifications}</div>
          <ul className="cv-bullets">{data.certifications.map((c, i) => <li key={i}>{c}</li>)}</ul></>
      )}

      {data.hobbies?.length > 0 && (
        <><div className="cv-section-title">{labels.hobbies}</div>
          <div className="cv-hobbies">{data.hobbies.join("  •  ")}</div></>
      )}

      {data.references?.length > 0 && (
        <><div className="cv-section-title">{labels.references}</div>
          {isOnRequest(data.references) ? (
            <div className="cv-hobbies">{labels.onRequest}</div>
          ) : (
            <div className="cv-ref-grid">
              {data.references.map((r, i) => (
                <div className="cv-ref-item" key={i}>
                  <div className="cv-ref-name">{r.name}</div>
                  {r.title && <div>{r.title}</div>}
                  {r.company && <div>{r.company}</div>}
                  {r.contact && <div style={{ color: "#777" }}><bdi>{r.contact}</bdi></div>}
                </div>
              ))}
            </div>
          )}</>
      )}
    </div>
  );
}
