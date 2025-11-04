// App-specific client logic: handles create, update, and delete blog posts via Fetch API
// This file intentionally separates business logic from the theme's scripts.js

window.addEventListener("DOMContentLoaded", () => {
  // Handle Create Post Form Submission with Fetch
  const createPostForm = document.getElementById("createPostForm");
  if (createPostForm) {
    createPostForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitButton = document.getElementById("submitButton");
      const buttonText = submitButton?.querySelector(".button-text");
      const spinner = submitButton?.querySelector(".spinner-border");
      const messageDiv = document.getElementById("message");

      // Disable button and show loading
      if (submitButton && buttonText && spinner) {
        submitButton.disabled = true;
        buttonText.textContent = "Creating...";
        spinner.classList.remove("d-none");
      }
      if (messageDiv) messageDiv.style.display = "none";

      const titleEl = document.getElementById("title");
      const bodyEl = document.getElementById("body");
      const formData = {
        title: titleEl ? titleEl.value : "",
        body: bodyEl ? bodyEl.value : "",
        username: "Anonymous", // Adjust if you add author field
      };

      try {
        const response = await fetch("/api/posts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (data.success) {
          if (messageDiv) {
            messageDiv.className = "alert alert-success";
            messageDiv.textContent =
              "Post created successfully! Redirecting...";
            messageDiv.style.display = "block";
          }
          setTimeout(() => {
            window.location.href = "/";
          }, 1000);
        } else {
          throw new Error(data.message || "Failed to create post");
        }
      } catch (error) {
        const err = error && error.message ? error : { message: String(error) };
        if (messageDiv) {
          messageDiv.className = "alert alert-danger";
          messageDiv.textContent = `Error: ${err.message}`;
          messageDiv.style.display = "block";
        }
      } finally {
        if (submitButton && buttonText && spinner) {
          submitButton.disabled = false;
          buttonText.textContent = "Create Post";
          spinner.classList.add("d-none");
        }
      }
    });
  }

  // Handle Edit Post Form Submission with Fetch
  const editPostForm = document.getElementById("editPostForm");
  if (editPostForm) {
    editPostForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const postIdEl = document.getElementById("postId");
      const postId = postIdEl ? postIdEl.value : null;
      if (!postId) {
        alert("Error: Post ID not found");
        return;
      }

      const submitButton = document.getElementById("submitButton");
      const buttonText = submitButton?.querySelector(".button-text");
      const spinner = submitButton?.querySelector(".spinner-border");
      const messageDiv = document.getElementById("message");

      // Disable button and show loading
      if (submitButton && buttonText && spinner) {
        submitButton.disabled = true;
        buttonText.textContent = "Updating...";
        spinner.classList.remove("d-none");
      }
      if (messageDiv) messageDiv.style.display = "none";

      const titleEl = document.getElementById("title");
      const bodyEl = document.getElementById("body");
      const formData = {
        title: titleEl ? titleEl.value : "",
        body: bodyEl ? bodyEl.value : "",
      };

      try {
        const response = await fetch(`/api/posts/${postId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (data.success) {
          if (messageDiv) {
            messageDiv.className = "alert alert-success";
            messageDiv.textContent =
              "Post updated successfully! Redirecting...";
            messageDiv.style.display = "block";
          }
          setTimeout(() => {
            window.location.href = `/post/${postId}`;
          }, 1000);
        } else {
          throw new Error(data.message || "Failed to update post");
        }
      } catch (error) {
        const err = error && error.message ? error : { message: String(error) };
        if (messageDiv) {
          messageDiv.className = "alert alert-danger";
          messageDiv.textContent = `Error: ${err.message}`;
          messageDiv.style.display = "block";
        }
      } finally {
        if (submitButton && buttonText && spinner) {
          submitButton.disabled = false;
          buttonText.textContent = "Update Post";
          spinner.classList.add("d-none");
        }
      }
    });
  }

  // Handle Delete Post with Fetch
  const deletePostBtn = document.getElementById("deletePostBtn");
  if (deletePostBtn) {
    deletePostBtn.addEventListener("click", async () => {
      const postId = deletePostBtn.dataset
        ? deletePostBtn.dataset.postId
        : null;
      if (!postId) return;

      if (!confirm("Are you sure you want to delete this post?")) {
        return;
      }

      // Disable button and show loading
      const originalText = deletePostBtn.innerHTML;
      deletePostBtn.disabled = true;
      deletePostBtn.innerHTML =
        '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Deleting...';

      try {
        const response = await fetch(`/api/posts/${postId}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (data.success) {
          alert("Post deleted successfully!");
          window.location.href = "/";
        } else {
          throw new Error(data.message || "Failed to delete post");
        }
      } catch (error) {
        const err = error && error.message ? error : { message: String(error) };
        alert(`Error: ${err.message}`);
      } finally {
        deletePostBtn.disabled = false;
        deletePostBtn.innerHTML = originalText;
      }
    });
  }
});
