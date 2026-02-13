// Atmos – Real-Time Team Wellness Monitor
// API Config

const HOST = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// Auth APIs
export const SIGNUP_API = `${HOST}/api/auth/register`;
export const LOGIN_API = `${HOST}/api/auth/login`; 
export const GET_USER_DATA = `${HOST}/api/auth/getUserData`;

// Wellness APIs
export const ADD_SITE_RATING = `${HOST}/api/wellness/addSiteRating`;
export const ADD_SITE_FEEDBACK = `${HOST}/api/wellness/addSiteFeedback`;
export const ADD_SITE_BUG = `${HOST}/api/wellness/addSiteBug`;
export const ADD_SITE_SURVEY = `${HOST}/api/wellness/addSiteSurvey`;
export const ADD_FEEDBACK = `${HOST}/api/wellness/addFeedback`;
export const EDIT_FEEDBACK = `${HOST}/api/wellness/editFeedback`;
export const GET_FEEDBACK = `${HOST}/api/wellness/getFeedbacks`;
export const DELETE_FEEDBACK = `${HOST}/api/wellness/deleteFeedback`;

// Atmos Real-Time APIs 
export const ADD_PULSE = `${HOST}/api/wellness/addPulse`;
export const ADD_KUDOS = `${HOST}/api/wellness/addKudos`;
export const ADD_QUESTION = `${HOST}/api/wellness/addQuestion`;
export const GET_PULSE_STATS = `${HOST}/api/wellness/getPulseStats`;
export const GET_KUDOS = `${HOST}/api/wellness/getKudos`;
export const GET_QUESTIONS = `${HOST}/api/wellness/getQuestions`;