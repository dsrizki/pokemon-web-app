const returnApiResponse = (
    code: number,
    message: string,
    data?: [] | object
) => {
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

export default {
    returnApiResponse,
};
