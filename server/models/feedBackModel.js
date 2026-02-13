// Import required modules
const mongoose = require("mongoose");

// Define the feedback schema
const feedbackSchema = new mongoose.Schema({
  // Type of submission
  type: {
      type: String,
      enum: ['feedback', 'pulse', 'kudos', 'question'],
      default: 'feedback',
      required: true
  },
  
  // Sender information (Optional for anonymous types)
  UserId: {
    type: String,
    required: function() { return this.type === 'feedback'; } 
  },
  UserEmail: {
    type: String,
    required: function() { return this.type === 'feedback'; },
    lowercase: true,
    trim: true,
  },

  // Pulse Value
  value: {
      type: String,
      enum: ['Light', 'Good', 'Heavy'],
      required: function() { return this.type === 'pulse'; }
  },

  // Feedback details / Kudos Message / Question Text
  // We reuse 'companyName' as 'department' or 'team' for other types
  companyName: {
    type: String,
    // required: true, // Let's simplify and make it required but can be "General"
    default: 'General'
  },
  
  // User's Department (New) - for aggregating stats
  department: {
      type: String,
      default: 'General'
  },

  message: {
    type: String,
    required: function() { return this.type !== 'pulse'; }
  },
  
  // Additional information
  rating: {
    type: Number,
    min: 1,
    max: 5,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

// Create Feedback model using the feedback schema
const Feedback = mongoose.model("Feedback", feedbackSchema);

// Export the Feedback model for use in other parts of the application
module.exports = Feedback;