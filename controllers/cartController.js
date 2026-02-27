const { sendResponse, sendErrorResponse } = require('../utils/errorResponse');

exports.getCartForUser = (req, res) => {
    try {

        const userId = req.params.userId;

        if (!userId) {
            return sendErrorResponse(res, {
                statusCode: 400,
                message: "User ID is required"
            });
        }

        return sendResponse(
            res,
            `Fetching cart for user with ID: ${userId}`,
            200
        );

    } catch (err) {
        return sendErrorResponse(res, {
            statusCode: 500,
            message: "Failed to fetch cart"
        });
    }
};

exports.addProductToCart = (req, res) => {
    try {

        const userId = req.params.userId;

        if (!userId) {
            return sendErrorResponse(res, {
                statusCode: 400,
                message: "User ID is required"
            });
        }

        return sendResponse(
            res,
            `Adding product to cart for user with ID: ${userId}`,
            201
        );

    } catch (err) {
        return sendErrorResponse(res, {
            statusCode: 500,
            message: "Failed to add product to cart"
        });
    }
}