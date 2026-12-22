import { useEffect, useState } from 'react';
import { projectService } from '../../services/projectService';

function ProjectCard({ project }) {
  return (
    <div className="group dark:bg-dark-card bg-white border dark:border-dark-border border-light-border rounded-2xl overflow-hidden hover:border-gold transition-all duration-300 hover:shadow-xl hover:shadow-gold/10 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-40 dark:bg-dark-surface bg-light-surface overflow-hidden">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-16 h-16 rounded-xl bg-gold/20 flex items-center justify-center">
              <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </div>
          </div>
        )}
        {/* Category badge */}
        <span className="absolute top-3 left-3 px-2 py-0.5 text-xs font-medium bg-gold text-black rounded-full">
          {project.category === 'team' ? 'Team' : 'Personal'}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold dark:text-dark-text text-light-text text-sm leading-tight">
            {project.title}
          </h3>
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 rounded-lg bg-gold/20 hover:bg-gold flex items-center justify-center text-gold hover:text-black transition-all flex-shrink-0"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </a>
          )}
        </div>

        <p className="text-xs dark:text-dark-muted text-light-muted line-clamp-2 mb-3">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1">
          {project.technologies?.slice(0, 3).map(tech => (
            <span
              key={tech}
              className="px-2 py-0.5 text-xs dark:bg-dark-surface bg-light-surface dark:text-dark-muted text-light-muted rounded-md border dark:border-dark-border border-light-border"
            >
              {tech}
            </span>
          ))}
          {project.technologies?.length > 3 && (
            <span className="px-2 py-0.5 text-xs text-gold rounded-md">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [filter, setFilter]       = useState('all');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const result = await projectService.getAll();
      if (result.success) setProjects(result.data || []);
    } catch (err) {
      console.error('Projects load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = projects.filter(p => {
    if (filter === 'all')      return true;
    if (filter === 'featured') return p.is_featured;
    return p.category === filter;
  });

  return (
    <section id="projects" className="py-20 dark:bg-dark-surface bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gold/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold dark:text-dark-text text-light-text">My Projects</h2>
          </div>
          <span className="text-sm text-gold font-medium">{projects.length} total</span>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-8">
          {['all', 'featured', 'personal', 'team'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-sm font-medium rounded-lg capitalize transition-all ${
                filter === f
                  ? 'bg-gold text-black'
                  : 'dark:bg-dark-card bg-white dark:text-dark-muted text-light-muted border dark:border-dark-border border-light-border hover:border-gold hover:text-gold'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map(i => (
              <div key={i} className="dark:bg-dark-card bg-white rounded-2xl h-56 animate-pulse border dark:border-dark-border border-light-border" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gold/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
              </svg>
            </div>
            <p className="dark:text-dark-muted text-light-muted">No projects yet. Add some from admin dashboard!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
