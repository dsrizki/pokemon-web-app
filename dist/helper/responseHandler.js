"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const returnApiResponse = (code, message, data) => {
    const response = {
        statusCode: code,
        response: {
            code,
            message,
            data,
        },
    };
    return response;
};
exports.default = {
    returnApiResponse,
};
//# sourceMappingURL=responseHandler.js.map