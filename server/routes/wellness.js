// Import required modules and controllers
const express = require("express");
const {
  addFeedback,
  editFeedback,
  deleteFeedback,
  getFeedbacks,
  addSiteFeedback,
  addSiteBug,
  addSiteRating,
  addSiteSurvey,
  addPulse,
  addKudos,
  addQuestion,
  getPulseStats,
  getKudos,
  getQuestions
} = require("../controllers/wellnessController");

// Create a new router instances
const router = express.Router();

//Add Middlware
const {Protect} = require('../middleware/authMiddleware')

// Define routes and corresponding controller methods
router.route("/addSiteRating").post(Protect,addSiteRating); // POST request to Add a Feedback
router.route("/addSiteFeedback").post(Protect,addSiteFeedback); // POST request to Add a Feedback
router.route("/addSiteBug").post(Protect,addSiteBug); // POST request to Add a Feedback
router.route("/addSiteSurvey").post(Protect,addSiteSurvey); // POST request to Add a Feedback
router.route("/addFeedback").post(Protect,addFeedback); // POST request to Add a Feedback
router.route("/editFeedback").put(Protect,editFeedback); // Edit request to Edit a Feedback
router.route("/deleteFeedback/:feedbackId").delete(Protect,deleteFeedback); // Delete request to delete a feeback
router.route("/getFeedbacks/:companyName").get(Protect,getFeedbacks); // Get request to get all Feedbacks

// Atmos Routes
router.route("/addPulse").post(Protect, addPulse);
router.route("/addKudos").post(Protect, addKudos);
router.route("/addQuestion").post(Protect, addQuestion);
router.route("/getPulseStats").get(Protect, getPulseStats);
router.route("/getKudos").get(Protect, getKudos);
router.route("/getQuestions").get(Protect, getQuestions);

// Export the router for use in other parts of the application
module.exports = router;