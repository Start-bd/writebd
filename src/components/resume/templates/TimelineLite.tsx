import { ResumeData, DesignSettings, themeColors, fontFamilies, spacingValues } from '@/lib/resume-templates';

interface Props {
  data: ResumeData;
  settings: DesignSettings;
  templateId: string;
}

export function TimelineLite({ data, settings, templateId }: Props) {
  const theme = themeColors[settings.theme];
  const font = fontFamilies[settings.font];
  const spacing = spacingValues[settings.spacing];

  const variants: Record<string, { dotSize: string; lineStyle: string }> = {
    T13: { dotSize: '12px', lineStyle: 'solid' },
    T14: { dotSize: '10px', lineStyle: 'dashed' },
    T15: { dotSize: '8px', lineStyle: 'dotted' },
    T16: { dotSize: '14px', lineStyle: 'solid' },
  };

  const variant = variants[templateId] || variants.T13;

  return (
    <div
      className="w-full max-w-[210mm] mx-auto bg-white p-6"
      style={{ fontFamily: font }}
    >
      {/* Header */}
      <header className="text-center mb-8 pb-6 border-b-2" style={{ borderColor: theme.accent }}>
        <h1 className="text-3xl font-bold" style={{ color: theme.primary }}>
          {data.basics.name || 'Your Name'}
        </h1>
        <p className="text-lg text-muted-foreground mt-1">{data.basics.title || 'Professional Title'}</p>
        <div className="flex justify-center flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
          {data.basics.email && <span>{data.basics.email}</span>}
          {data.basics.phone && <span>{data.basics.phone}</span>}
          {data.basics.location && <span>{data.basics.location}</span>}
        </div>
        {data.basics.links.length > 0 && (
          <div className="flex justify-center gap-4 mt-2">
            {data.basics.links.map((link, i) => (
              <a key={i} href={link.url} className="text-sm underline" style={{ color: theme.accent }}>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {data.summary && !settings.hiddenSections.includes('summary') && (
        <section className="mb-8">
          <p className="text-center text-sm leading-relaxed max-w-2xl mx-auto text-muted-foreground">
            {data.summary}
          </p>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column - Timeline Experience */}
        <div>
          {data.experience.length > 0 && !settings.hiddenSections.includes('experience') && (
            <section>
              <h2 className="text-lg font-bold mb-4" style={{ color: theme.primary }}>
                Career Journey
              </h2>
              <div className="relative pl-6">
                {/* Timeline line */}
                <div
                  className="absolute left-0 top-2 bottom-2 w-0.5"
                  style={{
                    backgroundColor: theme.accent,
                    borderStyle: variant.lineStyle,
                  }}
                />
                <div className="space-y-6">
                  {data.experience.map((exp, i) => (
                    <div key={i} className="relative">
                      {/* Timeline dot */}
                      <div
                        className="absolute rounded-full"
                        style={{
                          width: variant.dotSize,
                          height: variant.dotSize,
                          backgroundColor: theme.primary,
                          left: `-${parseInt(variant.dotSize) / 2 + 12}px`,
                          top: '4px',
                        }}
                      />
                      <div>
                        <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ backgroundColor: theme.accent + '30' }}>
                          {exp.start} - {exp.end || 'Present'}
                        </span>
                        <h3 className="font-semibold mt-1">{exp.role}</h3>
                        <p className="text-sm" style={{ color: theme.accent }}>{exp.company}</p>
                        {exp.bullets.length > 0 && (
                          <ul className="mt-2 text-sm space-y-1 text-muted-foreground">
                            {exp.bullets.map((bullet, j) => (
                              <li key={j}>• {bullet}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Education Timeline */}
          {data.education.length > 0 && !settings.hiddenSections.includes('education') && (
            <section style={{ marginTop: spacing.section }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: theme.primary }}>
                Education Path
              </h2>
              <div className="relative pl-6">
                <div
                  className="absolute left-0 top-2 bottom-2 w-0.5"
                  style={{ backgroundColor: theme.accent }}
                />
                <div className="space-y-4">
                  {data.education.map((edu, i) => (
                    <div key={i} className="relative">
                      <div
                        className="absolute rounded-full"
                        style={{
                          width: variant.dotSize,
                          height: variant.dotSize,
                          backgroundColor: theme.primary,
                          left: `-${parseInt(variant.dotSize) / 2 + 12}px`,
                          top: '4px',
                        }}
                      />
                      <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ backgroundColor: theme.accent + '30' }}>
                        {edu.year}
                      </span>
                      <h3 className="font-semibold mt-1">{edu.degree}</h3>
                      <p className="text-sm text-muted-foreground">{edu.school}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right Column - Skills, Projects, etc */}
        <div className="space-y-6">
          {/* Skills */}
          {data.skills.length > 0 && !settings.hiddenSections.includes('skills') && (
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: theme.primary }}>
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm rounded-full"
                    style={{ backgroundColor: theme.primary, color: '#fff' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && !settings.hiddenSections.includes('projects') && (
            <section>
              <h2 className="text-lg font-bold mb-3" style={{ color: theme.primary }}>
                Projects
              </h2>
              <div className="space-y-3">
                {data.projects.map((project, i) => (
                  <div key={i} className="p-3 rounded-lg" style={{ backgroundColor: theme.accent + '10' }}>
                    <h3 className="font-semibold">{project.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                    {project.link && (
                      <a href={project.link} className="text-xs underline mt-1 inline-block" style={{ color: theme.accent }}>
                        View Project →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {data.certifications.length > 0 && !settings.hiddenSections.includes('certifications') && (
            <section>
              <h2 className="text-lg font-bold mb-2" style={{ color: theme.primary }}>
                Certifications
              </h2>
              <ul className="space-y-1">
                {data.certifications.map((cert, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span style={{ color: theme.accent }}>✓</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Languages */}
          {data.languages.length > 0 && !settings.hiddenSections.includes('languages') && (
            <section>
              <h2 className="text-lg font-bold mb-2" style={{ color: theme.primary }}>
                Languages
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.languages.map((lang, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm border rounded-full"
                    style={{ borderColor: theme.accent, color: theme.primary }}
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
