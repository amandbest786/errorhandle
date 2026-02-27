const { sendErrorResponse, sendResponse } = require('../utils/errorResponse');

const getAllUsers = (req, res) => {
  try {

    const users = "Fetches all users";

    return sendResponse(res, users, 200);

  } catch (err) {
    return sendErrorResponse(res, {
      statusCode: 500,
      message: "Failed to fetch users"
    });
  }
};

const addUser = (req, res) => {
  try {

    const message = "Add a new user";

    return sendResponse(res, message, 201);

  } catch (err) {
    return sendErrorResponse(res, {
      statusCode: 500,
      message: "Failed to add user"
    });
  }
};

const getUserById = (req, res) => {
  try {

    const userId = req.params.id;

    if (!userId) {
      return sendErrorResponse(res, {
        statusCode: 400,
        message: "User ID is required"
      });
    }

    return sendResponse(res, `Fetches user with ID: ${userId}`, 200);

  } catch (err) {
    return sendErrorResponse(res, {
      statusCode: 500,
      message: "Failed to fetch user"
    });
  }
};

module.exports = {
  getAllUsers,
  addUser,
  getUserById
};