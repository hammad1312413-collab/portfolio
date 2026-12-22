import { supabase, TABLES, BUCKETS } from '../config/supabase'

export const projectService = {
  // Get all projects
  async getAll() {
    try {
      const { data, error } = await supabase
        .from(TABLES.PROJECTS)
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Get project by ID
  async getById(id) {
    try {
      const { data, error} = await supabase
        .from(TABLES.PROJECTS)
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) throw error
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Get featured projects
  async getFeatured() {
    try {
      const { data, error } = await supabase
        .from(TABLES.PROJECTS)
        .select('*')
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
      
      if (error) throw error
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Create new project
  async create(projectData) {
    try {
      const { data, error } = await supabase
        .from(TABLES.PROJECTS)
        .insert([projectData])
        .select()
      
      if (error) throw error
      return { success: true, data: data[0] }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Update project
  async update(id, projectData) {
    try {
      const { data, error } = await supabase
        .from(TABLES.PROJECTS)
        .update(projectData)
        .eq('id', id)
        .select()
      
      if (error) throw error
      return { success: true, data: data[0] }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Delete project
  async delete(id) {
    try {
      const { error } = await supabase
        .from(TABLES.PROJECTS)
        .delete()
        .eq('id', id)
      
      if (error) throw error
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Upload image
  async uploadImage(file) {
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `project-${Date.now()}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from(BUCKETS.PROJECTS)
        .upload(fileName, file)

      if (uploadError) throw uploadError

      const { data } = supabase.storage
        .from(BUCKETS.PROJECTS)
        .getPublicUrl(fileName)

      return { success: true, url: data.publicUrl }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Delete image
  async deleteImage(imageUrl) {
    try {
      // Extract file path from URL
      const urlParts = imageUrl.split('/')
      const fileName = urlParts[urlParts.length - 1]

      const { error } = await supabase.storage
        .from(BUCKETS.PROJECTS)
        .remove([fileName])

      if (error) throw error
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}
