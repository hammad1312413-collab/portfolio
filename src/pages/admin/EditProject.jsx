import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { projectService } from '../../services/projectService';

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'personal',
    technologies: '',
    github_url: '',
    live_url: '',
    image_url: '',
    is_featured: false
  });

  useEffect(() => {
    loadProject();
  }, [id]);

  const loadProject = async () => {
    try {
      const result = await projectService.getById(id);
      if (result.success && result.data) {
        const p = result.data;
        setFormData({
          title: p.title || '',
          description: p.description || '',
          category: p.category || 'personal',
          technologies: Array.isArray(p.technologies) ? p.technologies.join(', ') : '',
          github_url: p.github_url || '',
          live_url: p.live_url || '',
          image_url: p.image_url || '',
          is_featured: p.is_featured || false
        });
        setImagePreview(p.image_url || '');
      } else {
        alert('Project not found');
        navigate('/admin/projects');
      }
    } catch (err) {
      console.error('Error loading project:', err);
      alert('Failed to load project');
      navigate('/admin/projects');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Image must be smaller than 2MB');
      return;
    }

    setError('');
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const technologies = formData.technologies
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);

      if (technologies.length === 0) {
        setError('Please add at least one technology');
        setSaving(false);
        return;
      }

      let image_url = formData.image_url;

      // Upload new image if selected
      if (imageFile) {
        // Delete old image first if exists
        if (formData.image_url) {
          await projectService.deleteImage(formData.image_url);
        }

        const uploadResult = await projectService.uploadImage(imageFile);
        if (!uploadResult.success) {
          setError('Image upload failed: ' + uploadResult.error);
          setSaving(false);
          return;
        }
        image_url = uploadResult.url;
      }

      const projectData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        technologies,
        github_url: formData.github_url,
        live_url: formData.live_url,
        image_url,
        is_featured: formData.is_featured
      };

      const result = await projectService.update(id, projectData);

      if (!result.success) {
        setError('Failed to update project: ' + result.error);
      } else {
        navigate('/admin/projects');
      }
    } catch (err) {
      console.error('Error updating project:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <p className="text-lg">Loading project...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 shadow mb-8">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Edit Project</h1>
          <Link to="/admin/projects" className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded">
            Back to Projects
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 max-w-3xl pb-10">
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-6">

          {error && (
            <div className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 p-4 rounded-lg">
              ⚠️ {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Project Title *</label>
            <input
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="personal">Personal Project</option>
              <option value="team">Team Project</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Technologies * (comma separated)</label>
            <input
              name="technologies"
              type="text"
              value={formData.technologies}
              onChange={handleChange}
              required
              placeholder="React, Tailwind CSS, Supabase"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">Separate each technology with a comma</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">GitHub URL</label>
            <input
              name="github_url"
              type="url"
              value={formData.github_url}
              onChange={handleChange}
              placeholder="https://github.com/username/repo"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Live Demo URL</label>
            <input
              name="live_url"
              type="url"
              value={formData.live_url}
              onChange={handleChange}
              placeholder="https://myproject.com"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Project Image (max 2MB)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700"
            />
            {imagePreview && (
              <div className="mt-3">
                <p className="text-xs text-gray-500 mb-2">
                  {imageFile ? '🆕 New image:' : '📷 Current image:'}
                </p>
                <img src={imagePreview} alt="Preview" className="max-w-xs rounded-lg shadow" />
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <input
              name="is_featured"
              type="checkbox"
              checked={formData.is_featured}
              onChange={handleChange}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <label className="text-sm font-medium">Feature on homepage</label>
          </div>

          <div className="flex gap-4 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-md transition"
            >
              {saving ? '⏳ Saving...' : '✅ Update Project'}
            </button>
            <Link
              to="/admin/projects"
              className="flex-1 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-center font-medium py-3 px-6 rounded-md transition"
            >
              Cancel
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EditProject;
