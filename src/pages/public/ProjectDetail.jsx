import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectService } from '../../services/projectService';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProject();
  }, [id]);

  const loadProject = async () => {
    try {
      const data = await projectService.getById(id);
      if (data) {
        setProject(data);
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Error loading project:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!project) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Placeholder - UI will be designed later */}
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={() => navigate('/')}
          className="mb-4 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded"
        >
          ← Back to Home
        </button>
        
        <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
        <p className="mb-4">{project.description}</p>
        
        {project.image_url && (
          <img 
            src={project.image_url} 
            alt={project.title}
            className="w-full max-w-2xl mb-4"
          />
        )}
        
        <div className="mb-4">
          <h2 className="text-2xl font-semibold mb-2">Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span key={index} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex gap-4">
          {project.github_url && (
            <a 
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-800 text-white rounded"
            >
              GitHub
            </a>
          )}
          {project.live_url && (
            <a 
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail;
