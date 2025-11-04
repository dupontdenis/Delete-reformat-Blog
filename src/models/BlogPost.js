import mongoose from "mongoose";

const Schema = mongoose.Schema;

/**
 * Blog Post Schema
 * Defines the structure and validation for blog posts stored in MongoDB
 */
const BlogPostSchema = new Schema({
  title: {
    type: String,
    required: [true, "Please provide a title"],
    trim: true,
    minlength: [3, "Title must be at least 3 characters"],
    maxlength: [200, "Title cannot exceed 200 characters"],
  },
  body: {
    type: String,
    required: [true, "Please provide post content"],
    trim: true,
    minlength: [10, "Post content must be at least 10 characters"],
  },
  username: {
    type: String,
    default: "SuperDupont",
    trim: true,
  },
  datePosted: {
    type: Date,
    default: new Date(),
  },
});

const BlogPost = mongoose.model("BlogPost", BlogPostSchema);
export default BlogPost;
