import { ResumeData, DesignSettings, themeColors, fontFamilies, spacingValues } from '@/lib/resume-templates';

interface Props {
  data: ResumeData;
  settings: DesignSettings;
  templateId: string;
}

export function OneColumnATS({ data, settings, templateId }: Props) {
  const theme = themeColors[settings.theme];
  const font = fontFamilies[settings.font];
  const spacing = spacingValues[settings.spacing];

  // Variant styles based on template ID
  const variants: Record<string, { headerBg: string; borderStyle: string }> = {
    T01: { headerBg: 'transparent', borderStyle: '2px solid' },
    T02: { headerBg: 'transparent', borderStyle: '1px solid' },
    T03: { headerBg: theme.primary, borderStyle: 'none' },
    T04: { headerBg: 'transparent', borderStyle: '1px dashed' },
  };

  const variant = variants[templateId] || variants.T01;
  const isHeaderDark = variant.headerBg !== 'transparent';

  return (
    <div
      className="w-full max-w-[210mm] mx-auto bg-white text-foreground"
      style={{ fontFamily: font }}
    >
      {/* Header */}
      <header
        className="p-6"
        style={{
          backgroundColor: variant.headerBg,
          color: isHeaderDark ? '#fff' : theme.primary,
        }}
      >
        <h1 className="text-2xl font-bold">{data.basics.name || 'Your Name'}</h1>
        <p className="text-lg opacity-90">{data.basics.title || 'Professional Title'}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm opacity-80">
          {data.basics.email && <span>{data.basics.email}</span>}
          {data.basics.phone && <span>{data.basics.phone}</span>}
          {data.basics.location && <span>{data.basics.location}</span>}
        </div>
        {data.basics.links.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-2 text-sm">
            {data.basics.links.map((link, i) => (
              <a key={i} href={link.url} className="underline">
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="p-6 space-y-6" style={{ paddingTop: spacing.section }}>
        {/* Summary */}
        {data.summary && !settings.hiddenSections.includes('summary') && (
          <section>
            <h2
              className="text-lg font-semibold mb-2 pb-1"
              style={{ color: theme.primary, borderBottom: variant.borderStyle + ' ' + theme.accent }}
            >
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed">{data.summary}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && !settings.hiddenSections.includes('experience') && (
          <section style={{ marginTop: spacing.section }}>
            <h2
              className="text-lg font-semibold mb-3 pb-1"
              style={{ color: theme.primary, borderBottom: variant.borderStyle + ' ' + theme.accent }}
            >
              Experience
            </h2>
            <div className="space-y-4">
              {data.experience.map((exp, i) => (
                <div key={i} style={{ marginTop: i > 0 ? spacing.item : 0 }}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{exp.role}</h3>
                      <p className="text-sm" style={{ color: theme.accent }}>{exp.company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {exp.start} - {exp.end || 'Present'}
                    </span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-inside mt-2 text-sm space-y-1">
                      {exp.bullets.map((bullet, j) => (
                        <li key={j}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && !settings.hiddenSections.includes('education') && (
          <section style={{ marginTop: spacing.section }}>
            <h2
              className="text-lg font-semibold mb-3 pb-1"
              style={{ color: theme.primary, borderBottom: variant.borderStyle + ' ' + theme.accent }}
            >
              Education
            </h2>
            <div className="space-y-2">
              {data.education.map((edu, i) => (
                <div key={i} className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <p className="text-sm" style={{ color: theme.accent }}>{edu.school}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{edu.year}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {data.skills.length > 0 && !settings.hiddenSections.includes('skills') && (
          <section style={{ marginTop: spacing.section }}>
            <h2
              className="text-lg font-semibold mb-2 pb-1"
              style={{ color: theme.primary, borderBottom: variant.borderStyle + ' ' + theme.accent }}
            >
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-sm rounded"
                  style={{ backgroundColor: theme.accent + '20', color: theme.primary }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && !settings.hiddenSections.includes('projects') && (
          <section style={{ marginTop: spacing.section }}>
            <h2
              className="text-lg font-semibold mb-3 pb-1"
              style={{ color: theme.primary, borderBottom: variant.borderStyle + ' ' + theme.accent }}
            >
              Projects
            </h2>
            <div className="space-y-3">
              {data.projects.map((project, i) => (
                <div key={i}>
                  <h3 className="font-semibold">{project.name}</h3>
                  <p className="text-sm">{project.description}</p>
                  {project.link && (
                    <a href={project.link} className="text-sm underline" style={{ color: theme.accent }}>
                      View Project
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {data.certifications.length > 0 && !settings.hiddenSections.includes('certifications') && (
          <section style={{ marginTop: spacing.section }}>
            <h2
              className="text-lg font-semibold mb-2 pb-1"
              style={{ color: theme.primary, borderBottom: variant.borderStyle + ' ' + theme.accent }}
            >
              Certifications
            </h2>
            <ul className="list-disc list-inside text-sm space-y-1">
              {data.certifications.map((cert, i) => (
                <li key={i}>{cert}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Languages */}
        {data.languages.length > 0 && !settings.hiddenSections.includes('languages') && (
          <section style={{ marginTop: spacing.section }}>
            <h2
              className="text-lg font-semibold mb-2 pb-1"
              style={{ color: theme.primary, borderBottom: variant.borderStyle + ' ' + theme.accent }}
            >
              Languages
            </h2>
            <div className="flex flex-wrap gap-2 text-sm">
              {data.languages.map((lang, i) => (
                <span key={i}>{lang}</span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
