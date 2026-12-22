const services = [
  { title: 'Website Development', desc: 'Modern & Responsive Websites' },
  { title: 'Web Applications',    desc: 'Scalable Web Apps' },
  { title: 'UI/UX Design',        desc: 'Beautiful & Intuitive Designs' },
  { title: 'E-Commerce',          desc: 'Online Store Solutions' },
];

export default function Services() {
  return (
    <section id="services" className="py-20 dark:bg-dark-bg bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gold/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold dark:text-dark-text text-light-text">My Services</h2>
          </div>
          <button className="text-sm text-gold hover:text-gold-dark font-medium flex items-center gap-1 transition-colors">
            All →
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map(({ title, desc }) => (
            <div
              key={title}
              className="dark:bg-dark-card bg-white border dark:border-dark-border border-light-border rounded-2xl p-5 hover:border-gold transition-all duration-200 hover:shadow-lg hover:shadow-gold/10 group cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center mb-4 group-hover:bg-gold/30 transition-colors">
                <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                </svg>
              </div>
              <h3 className="font-bold dark:text-dark-text text-light-text text-sm mb-1">{title}</h3>
              <p className="text-xs dark:text-dark-muted text-light-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
