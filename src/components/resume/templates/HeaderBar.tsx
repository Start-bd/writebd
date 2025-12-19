import { ResumeData, DesignSettings, themeColors, fontFamilies, spacingValues } from '@/lib/resume-templates';

interface Props {
  data: ResumeData;
  settings: DesignSettings;
  templateId: string;
}

export function HeaderBar({ data, settings, templateId }: Props) {
  const theme = themeColors[settings.theme];
  const font = fontFamilies[settings.font];
  const spacing = spacingValues[settings.spacing];

  const variants: Record<string, { headerHeight: string; showSkillsBar: boolean }> = {
    T09: { headerHeight: '120px', showSkillsBar: false },
    T10: { headerHeight: '100px', showSkillsBar: true },
    T11: { headerHeight: '140px', showSkillsBar: false },
    T12: { headerHeight: '100px', showSkillsBar: true },
  };

  const variant = variants[templateId] || variants.T09;

  return (
    <div
      className="w-full max-w-[210mm] mx-auto bg-white"
      style={{ fontFamily: font }}
    >
      {/* Bold Header */}
      <header
        className="px-6 flex flex-col justify-center"
        style={{
          backgroundColor: theme.primary,
          color: '#fff',
          minHeight: variant.headerHeight,
        }}
      >
        <h1 className="text-3xl font-bold">{data.basics.name || 'Your Name'}</h1>
        <p className="text-lg opacity-90 mt-1">{data.basics.title || 'Professional Title'}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm opacity-80">
          {data.basics.email && <span>✉ {data.basics.email}</span>}
          {data.basics.phone && <span>📞 {data.basics.phone}</span>}
          {data.basics.location && <span>📍 {data.basics.location}</span>}
        </div>
      </header>

      {/* Skills Bar */}
      {variant.showSkillsBar && data.skills.length > 0 && !settings.hiddenSections.includes('skills') && (
        <div
          className="px-6 py-3 flex flex-wrap gap-2"
          style={{ backgroundColor: theme.accent, color: '#fff' }}
        >
          {data.skills.slice(0, 8).map((skill, i) => (
            <span key={i} className="text-sm px-2 py-0.5 bg-white/20 rounded">
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="p-6 space-y-6">
        {/* Summary */}
        {data.summary && !settings.hiddenSections.includes('summary') && (
          <section>
            <h2 className="text-lg font-bold mb-2" style={{ color: theme.primary }}>
              About Me
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{data.summary}</p>
          </section>
        )}

        {/* Two Column Layout for Experience and Education */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Experience - 2/3 width */}
          <div className="md:col-span-2">
            {data.experience.length > 0 && !settings.hiddenSections.includes('experience') && (
              <section>
                <h2 className="text-lg font-bold mb-3" style={{ color: theme.primary }}>
                  Experience
                </h2>
                <div className="space-y-4">
                  {data.experience.map((exp, i) => (
                    <div key={i} className="border-l-2 pl-4" style={{ borderColor: theme.accent }}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{exp.role}</h3>
                          <p className="text-sm" style={{ color: theme.accent }}>{exp.company}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {exp.start} - {exp.end || 'Present'}
                        </span>
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className="mt-2 text-sm space-y-1 text-muted-foreground">
                          {exp.bullets.map((bullet, j) => (
                            <li key={j}>• {bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {data.projects.length > 0 && !settings.hiddenSections.includes('projects') && (
              <section style={{ marginTop: spacing.section }}>
                <h2 className="text-lg font-bold mb-3" style={{ color: theme.primary }}>
                  Projects
                </h2>
                <div className="space-y-3">
                  {data.projects.map((project, i) => (
                    <div key={i} className="border-l-2 pl-4" style={{ borderColor: theme.accent }}>
                      <h3 className="font-semibold">{project.name}</h3>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar - 1/3 width */}
          <div className="space-y-6">
            {/* Education */}
            {data.education.length > 0 && !settings.hiddenSections.includes('education') && (
              <section>
                <h2 className="text-lg font-bold mb-3" style={{ color: theme.primary }}>
                  Education
                </h2>
                <div className="space-y-3">
                  {data.education.map((edu, i) => (
                    <div key={i}>
                      <h3 className="font-semibold text-sm">{edu.degree}</h3>
                      <p className="text-sm text-muted-foreground">{edu.school}</p>
                      <p className="text-xs text-muted-foreground">{edu.year}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills (if not in bar) */}
            {!variant.showSkillsBar && data.skills.length > 0 && !settings.hiddenSections.includes('skills') && (
              <section>
                <h2 className="text-lg font-bold mb-2" style={{ color: theme.primary }}>
                  Skills
                </h2>
                <div className="flex flex-wrap gap-1">
                  {data.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 text-xs rounded"
                      style={{ backgroundColor: theme.accent + '30', color: theme.primary }}
                    >
                      {skill}
                    </span>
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
                <ul className="text-sm space-y-1 text-muted-foreground">
                  {data.certifications.map((cert, i) => (
                    <li key={i}>✓ {cert}</li>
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
                <ul className="text-sm space-y-1 text-muted-foreground">
                  {data.languages.map((lang, i) => (
                    <li key={i}>{lang}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
