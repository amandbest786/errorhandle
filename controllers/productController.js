const { sendErrorResponse, sendResponse } = require('../utils/errorResponse');

exports.getAllProducts = (req, res) => {
    try {

        const products = "Fetching all products";

        return sendResponse(res, products, 200);

    } catch (err) {
        return sendErrorResponse(res, {
            statusCode: 500,
            message: "Failed to fetch products"
        });
    }
};

exports.addProduct = (req, res) => {
    try {

        const message = "Adding a new product";

        return sendResponse(res, message, 201);

    } catch (err) {
        return sendErrorResponse(res, {
            statusCode: 500,
            message: "Failed to add product"
        });
    }
};

exports.getProductById = (req, res) => {
    try {

        const productId = req.params.id;

        if (!productId) {
            return sendErrorResponse(res, {
                statusCode: 400,
                message: "Product ID is required"
            });
        }

        return sendResponse(res, `Fetching product with ID: ${productId}`, 200);

    } catch (err) {
        return sendErrorResponse(res, {
            statusCode: 500,
            message: "Failed to fetch product"
        });
    }
};