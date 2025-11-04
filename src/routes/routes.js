import express from "express";
import * as blogController from "../controllers/blogController.js";
import * as pageController from "../controllers/pageController.js";

const router = express.Router();

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * PAGE ROUTES - Render HTML pages for user viewing
 * ═══════════════════════════════════════════════════════════════════════════
 */

// Home page - Display all blog posts
router.route("/").get(blogController.getAllPosts);

// Static pages
router.route("/about").get(pageController.showAbout);
router.route("/contact").get(pageController.showContact);

// Blog post pages
router.route("/create").get(blogController.showCreateForm); // Create form
router.route("/edit/:id").get(blogController.showEditForm); // Edit form
router.route("/post/:id").get(blogController.getPostById); // View post

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * API ROUTES - RESTful endpoints returning JSON
 * ═══════════════════════════════════════════════════════════════════════════
 */

// Create post
router.route("/api/posts").post(blogController.createPost);

// Update and delete posts
router
  .route("/api/posts/:id")
  .put(blogController.updatePost)
  .delete(blogController.deletePost);

export default router;
