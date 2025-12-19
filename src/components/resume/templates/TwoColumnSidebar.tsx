import { ResumeData, DesignSettings, themeColors, fontFamilies, spacingValues } from '@/lib/resume-templates';

interface Props {
  data: ResumeData;
  settings: DesignSettings;
  templateId: string;
}

export function TwoColumnSidebar({ data, settings, templateId }: Props) {
  const theme = themeColors[settings.theme];
  const font = fontFamilies[settings.font];
  const spacing = spacingValues[settings.spacing];

  const variants: Record<string, { sidebarBg: string; mainBg: string }> = {
    T05: { sidebarBg: theme.primary, mainBg: '#ffffff' },
    T06: { sidebarBg: 'hsl(210 40% 96%)', mainBg: '#ffffff' },
    T07: { sidebarBg: theme.accent, mainBg: '#fafafa' },
    T08: { sidebarBg: 'hsl(0 0% 10%)', mainBg: '#ffffff' },
  };

  const variant = variants[templateId] || variants.T05;
  const isDarkSidebar = templateId === 'T05' || templateId === 'T08';

  return (
    <div
      className="w-full max-w-[210mm] mx-auto flex bg-white"
      style={{ fontFamily: font, minHeight: '297mm' }}
    >
      {/* Sidebar */}
      <aside
        className="w-1/3 p-5"
        style={{
          backgroundColor: variant.sidebarBg,
          color: isDarkSidebar ? '#fff' : theme.primary,
        }}
      >
        <div className="mb-6">
          <h1 className="text-xl font-bold leading-tight">{data.basics.name || 'Your Name'}</h1>
          <p className="text-sm mt-1 opacity-90">{data.basics.title || 'Title'}</p>
        </div>

        {/* Contact */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Contact</h2>
          <div className="space-y-1 text-sm opacity-90">
            {data.basics.email && <p>{data.basics.email}</p>}
            {data.basics.phone && <p>{data.basics.phone}</p>}
            {data.basics.location && <p>{data.basics.location}</p>}
          </div>
          {data.basics.links.length > 0 && (
            <div className="mt-2 space-y-1">
              {data.basics.links.map((link, i) => (
                <a key={i} href={link.url} className="block text-sm underline opacity-80">
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Skills */}
        {data.skills.length > 0 && !settings.hiddenSections.includes('skills') && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Skills</h2>
            <div className="flex flex-wrap gap-1">
              {data.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 text-xs rounded"
                  style={{
                    backgroundColor: isDarkSidebar ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {data.languages.length > 0 && !settings.hiddenSections.includes('languages') && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Languages</h2>
            <ul className="text-sm space-y-1 opacity-90">
              {data.languages.map((lang, i) => (
                <li key={i}>{lang}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Certifications */}
        {data.certifications.length > 0 && !settings.hiddenSections.includes('certifications') && (
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Certifications</h2>
            <ul className="text-sm space-y-1 opacity-90">
              {data.certifications.map((cert, i) => (
                <li key={i}>{cert}</li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6" style={{ backgroundColor: variant.mainBg }}>
        {/* Summary */}
        {data.summary && !settings.hiddenSections.includes('summary') && (
          <section className="mb-6">
            <h2 className="text-lg font-semibold mb-2" style={{ color: theme.primary }}>
              Profile
            </h2>
            <p className="text-sm leading-relaxed">{data.summary}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && !settings.hiddenSections.includes('experience') && (
          <section style={{ marginBottom: spacing.section }}>
            <h2 className="text-lg font-semibold mb-3" style={{ color: theme.primary }}>
              Experience
            </h2>
            <div className="space-y-4">
              {data.experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-sm">{exp.role}</h3>
                      <p className="text-sm text-muted-foreground">{exp.company}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {exp.start} - {exp.end || 'Present'}
                    </span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc list-inside mt-1 text-sm space-y-0.5">
                      {exp.bullets.map((bullet, j) => (
                        <li key={j} className="text-muted-foreground">{bullet}</li>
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
          <section style={{ marginBottom: spacing.section }}>
            <h2 className="text-lg font-semibold mb-3" style={{ color: theme.primary }}>
              Education
            </h2>
            <div className="space-y-2">
              {data.education.map((edu, i) => (
                <div key={i} className="flex justify-between">
                  <div>
                    <h3 className="font-semibold text-sm">{edu.degree}</h3>
                    <p className="text-sm text-muted-foreground">{edu.school}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{edu.year}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && !settings.hiddenSections.includes('projects') && (
          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: theme.primary }}>
              Projects
            </h2>
            <div className="space-y-3">
              {data.projects.map((project, i) => (
                <div key={i}>
                  <h3 className="font-semibold text-sm">{project.name}</h3>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  {project.link && (
                    <a href={project.link} className="text-xs underline" style={{ color: theme.accent }}>
                      View
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
