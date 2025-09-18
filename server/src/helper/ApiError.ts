export default class ApiError extends Error {
    statusCode: number;
    data: any;

    constructor(
        statusCode: number,
        message: string | undefined,
        data?: any | undefined
    ) {
        super(message);
        this.statusCode = statusCode;
        this.data = data;
    }
}
