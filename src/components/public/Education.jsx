const education = [
  { degree: 'Matriculation',        school: 'Government School',           year: 'Completed',          status: 'done' },
  { degree: 'Intermediate',         school: 'College',                     year: 'Currently Enrolled', status: 'ongoing' },
  { degree: 'Self-Taught Developer',school: 'Online Resources & Projects', year: '2023 - Present',     status: 'ongoing' },
];

export default function Education() {
  return (
    <section id="education" className="py-20 dark:bg-dark-surface bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gold/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0z"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold dark:text-dark-text text-light-text">My Education</h2>
          </div>
          <button className="text-sm text-gold hover:text-gold-dark font-medium transition-colors">
            View All →
          </button>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {education.map(({ degree, school, year, status }) => (
            <div
              key={degree}
              className="dark:bg-dark-card bg-white border dark:border-dark-border border-light-border rounded-2xl p-5 hover:border-gold transition-all duration-200 hover:shadow-lg hover:shadow-gold/10 relative overflow-hidden"
            >
              {status === 'ongoing' && (
                <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-gold animate-pulse" />
              )}
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                </svg>
              </div>
              <h3 className="font-bold dark:text-dark-text text-light-text mb-1">{degree}</h3>
              <p className="text-sm dark:text-dark-muted text-light-muted mb-3">{school}</p>
              <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                status === 'ongoing'
                  ? 'bg-gold/20 text-gold'
                  : 'dark:bg-dark-surface bg-light-surface dark:text-dark-muted text-light-muted'
              }`}>
                {year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
