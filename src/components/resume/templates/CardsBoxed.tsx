import { ResumeData, DesignSettings, themeColors, fontFamilies, spacingValues } from '@/lib/resume-templates';

interface Props {
  data: ResumeData;
  settings: DesignSettings;
  templateId: string;
}

export function CardsBoxed({ data, settings, templateId }: Props) {
  const theme = themeColors[settings.theme];
  const font = fontFamilies[settings.font];
  const spacing = spacingValues[settings.spacing];

  const variants: Record<string, { cardStyle: string; headerStyle: string }> = {
    T17: { cardStyle: 'shadow-md rounded-lg', headerStyle: 'gradient' },
    T18: { cardStyle: 'border-2 rounded-xl', headerStyle: 'solid' },
    T19: { cardStyle: 'shadow-lg rounded-none', headerStyle: 'split' },
    T20: { cardStyle: 'border rounded-2xl shadow-sm', headerStyle: 'minimal' },
  };

  const variant = variants[templateId] || variants.T17;

  return (
    <div
      className="w-full max-w-[210mm] mx-auto p-6"
      style={{ fontFamily: font, backgroundColor: '#f8f9fa' }}
    >
      {/* Header Card */}
      <header
        className={`p-6 mb-6 ${variant.cardStyle}`}
        style={{
          background: variant.headerStyle === 'gradient'
            ? `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`
            : theme.primary,
          color: '#fff',
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{data.basics.name || 'Your Name'}</h1>
            <p className="text-lg opacity-90">{data.basics.title || 'Professional Title'}</p>
          </div>
          <div className="text-sm opacity-90 space-y-1 text-right">
            {data.basics.email && <p>{data.basics.email}</p>}
            {data.basics.phone && <p>{data.basics.phone}</p>}
            {data.basics.location && <p>{data.basics.location}</p>}
          </div>
        </div>
        {data.basics.links.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-4">
            {data.basics.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                className="text-sm px-3 py-1 bg-white/20 rounded-full hover:bg-white/30"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Summary Card */}
      {data.summary && !settings.hiddenSections.includes('summary') && (
        <div className={`bg-white p-5 mb-4 ${variant.cardStyle}`}>
          <h2 className="text-lg font-bold mb-2" style={{ color: theme.primary }}>
            About
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{data.summary}</p>
        </div>
      )}

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Experience Card */}
        {data.experience.length > 0 && !settings.hiddenSections.includes('experience') && (
          <div className={`bg-white p-5 ${variant.cardStyle} md:col-span-2`}>
            <h2 className="text-lg font-bold mb-4" style={{ color: theme.primary }}>
              Experience
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.experience.map((exp, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: theme.accent + '10', borderLeft: `3px solid ${theme.accent}` }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ backgroundColor: theme.primary, color: '#fff' }}>
                      {exp.start} - {exp.end || 'Present'}
                    </span>
                  </div>
                  <h3 className="font-semibold">{exp.role}</h3>
                  <p className="text-sm" style={{ color: theme.accent }}>{exp.company}</p>
                  {exp.bullets.length > 0 && (
                    <ul className="mt-2 text-sm space-y-1 text-muted-foreground">
                      {exp.bullets.slice(0, 2).map((bullet, j) => (
                        <li key={j}>• {bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education Card */}
        {data.education.length > 0 && !settings.hiddenSections.includes('education') && (
          <div className={`bg-white p-5 ${variant.cardStyle}`}>
            <h2 className="text-lg font-bold mb-3" style={{ color: theme.primary }}>
              Education
            </h2>
            <div className="space-y-3">
              {data.education.map((edu, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: theme.accent + '10' }}
                >
                  <h3 className="font-semibold text-sm">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground">{edu.school}</p>
                  <span className="text-xs" style={{ color: theme.accent }}>{edu.year}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Card */}
        {data.skills.length > 0 && !settings.hiddenSections.includes('skills') && (
          <div className={`bg-white p-5 ${variant.cardStyle}`}>
            <h2 className="text-lg font-bold mb-3" style={{ color: theme.primary }}>
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 text-sm rounded-lg font-medium"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}20, ${theme.accent}20)`,
                    color: theme.primary,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects Card */}
        {data.projects.length > 0 && !settings.hiddenSections.includes('projects') && (
          <div className={`bg-white p-5 ${variant.cardStyle} md:col-span-2`}>
            <h2 className="text-lg font-bold mb-3" style={{ color: theme.primary }}>
              Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {data.projects.map((project, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg border-2"
                  style={{ borderColor: theme.accent + '40' }}
                >
                  <h3 className="font-semibold" style={{ color: theme.primary }}>{project.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      className="text-xs font-medium mt-2 inline-block"
                      style={{ color: theme.accent }}
                    >
                      View →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications & Languages */}
        {(data.certifications.length > 0 || data.languages.length > 0) && (
          <div className={`bg-white p-5 ${variant.cardStyle} md:col-span-2`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.certifications.length > 0 && !settings.hiddenSections.includes('certifications') && (
                <div>
                  <h2 className="text-lg font-bold mb-2" style={{ color: theme.primary }}>
                    Certifications
                  </h2>
                  <div className="space-y-2">
                    {data.certifications.map((cert, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <span
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                          style={{ backgroundColor: theme.accent, color: '#fff' }}
                        >
                          ✓
                        </span>
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {data.languages.length > 0 && !settings.hiddenSections.includes('languages') && (
                <div>
                  <h2 className="text-lg font-bold mb-2" style={{ color: theme.primary }}>
                    Languages
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {data.languages.map((lang, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm rounded-full border"
                        style={{ borderColor: theme.primary, color: theme.primary }}
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
