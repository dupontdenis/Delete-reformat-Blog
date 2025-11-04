/**
 * PAGE CONTROLLERS - Render static pages
 * These controllers handle rendering static pages like About and Contact
 */

/**
 * Show about page
 * @desc    Render about page
 * @route   GET /about
 * @access  Public
 */
export const showAbout = (req, res) => {
  res.render("about");
};

/**
 * Show contact page
 * @desc    Render contact page
 * @route   GET /contact
 * @access  Public
 */
export const showContact = (req, res) => {
  res.render("contact");
};
