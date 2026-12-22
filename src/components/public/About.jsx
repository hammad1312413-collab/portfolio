export default function About() {
  return (
    <section id="about" className="py-20 dark:bg-dark-surface bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-gold/20 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
            </svg>
          </div>
          <h2 className="text-2xl font-bold dark:text-dark-text text-light-text">About Me</h2>
        </div>

        <div className="dark:bg-dark-card bg-white border dark:border-dark-border border-light-border rounded-2xl p-8">
          <p className="dark:text-dark-muted text-light-muted leading-relaxed mb-4 text-base">
            I'm <span className="text-gold font-semibold">Hammad Ali</span>, a frontend developer from
            <span className="dark:text-dark-text text-light-text font-medium"> Lyari, Karachi, Pakistan</span>.
            I love turning ideas into clean, functional websites using modern web technologies.
          </p>
          <p className="dark:text-dark-muted text-light-muted leading-relaxed mb-4 text-base">
            I also run two YouTube channels where I share content — one focused on tech and development,
            and another on curiosity-driven topics. Both are managed with the help of AI tools to deliver
            consistent, quality content.
          </p>
          <p className="dark:text-dark-muted text-light-muted leading-relaxed text-base">
            Currently enrolled in Intermediate while actively building real-world projects to sharpen
            my skills as a fresher developer.
          </p>
        </div>
      </div>
    </section>
  );
}
