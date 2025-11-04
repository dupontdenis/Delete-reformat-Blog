import BlogPost from "../models/BlogPost.js";

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * PAGE CONTROLLERS - Render HTML pages
 * ═══════════════════════════════════════════════════════════════════════════
 */

/**
 * Get all blog posts and render homepage
 * @desc    Get all blog posts
 * @route   GET /
 * @access  Public
 */
export const getAllPosts = async (req, res) => {
  try {
    const blogposts = await BlogPost.find({});
    res.render("index", { blogposts });
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    res.status(500).send("Error loading blog posts");
  }
};

/**
 * Get single blog post by ID and render post page
 * @desc    Get single blog post
 * @route   GET /post/:id
 * @access  Public
 */
export const getPostById = async (req, res) => {
  try {
    const blogpost = await BlogPost.findById(req.params.id);
    if (!blogpost) {
      return res.status(404).send("Blog post not found");
    }
    res.render("post", { blogpost });
  } catch (error) {
    console.error("Error fetching blog post:", error);
    res.status(500).send("Error loading blog post");
  }
};

/**
 * Show create post form page
 * @desc    Show create post form
 * @route   GET /create
 * @access  Public
 */
export const showCreateForm = (req, res) => {
  res.render("create");
};

/**
 * Show edit post form with pre-filled data
 * @desc    Show edit post form
 * @route   GET /edit/:id
 * @access  Public
 */
export const showEditForm = async (req, res) => {
  try {
    const blogpost = await BlogPost.findById(req.params.id);
    if (!blogpost) {
      return res.status(404).send("Blog post not found");
    }
    res.render("edit", { blogpost });
  } catch (error) {
    console.error("Error fetching blog post for edit:", error);
    res.status(500).send("Error loading blog post");
  }
};

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * API CONTROLLERS - Handle data operations and return JSON
 * ═══════════════════════════════════════════════════════════════════════════
 */

/**
 * Create new blog post
 * @desc    Create and save new blog post
 * @route   POST /api/posts
 * @access  Public
 * @body    {title, body, username}
 * @returns {success, message, post}
 */
export const createPost = async (req, res) => {
  try {
    const newPost = await BlogPost.create(req.body);
    console.log(`✓ Post created: ${newPost.title}`);
    res.status(201).json({
      success: true,
      message: "Blog post created successfully",
      post: newPost,
    });
  } catch (error) {
    console.error("Error creating blog post:", error);
    res.status(500).json({
      success: false,
      message: "Error creating blog post",
      error: error.message,
    });
  }
};

/**
 * Update existing blog post
 * @desc    Update blog post by ID
 * @route   PUT /api/posts/:id
 * @access  Public
 * @param   {id} Post ID to update
 * @body    {title, body}
 * @returns {success, message, post}
 */
export const updatePost = async (req, res) => {
  try {
    const updatedPost = await BlogPost.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }
    console.log(`✓ Post updated: ${updatedPost.title}`);
    res.status(200).json({
      success: true,
      message: "Blog post updated successfully",
      post: updatedPost,
    });
  } catch (error) {
    console.error("Error updating blog post:", error);
    res.status(500).json({
      success: false,
      message: "Error updating blog post",
      error: error.message,
    });
  }
};

/**
 * Delete blog post
 * @desc    Delete blog post by ID
 * @route   DELETE /api/posts/:id
 * @access  Public
 * @param   {id} Post ID to delete
 * @returns {success, message, post}
 */
export const deletePost = async (req, res) => {
  try {
    const deletedPost = await BlogPost.findByIdAndDelete(req.params.id);
    if (!deletedPost) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }
    console.log(`✓ Post deleted: ${deletedPost.title}`);
    res.status(200).json({
      success: true,
      message: "Blog post deleted successfully",
      post: deletedPost,
    });
  } catch (error) {
    console.error("Error deleting blog post:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting blog post",
      error: error.message,
    });
  }
};
