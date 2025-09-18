"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const routes_1 = __importDefault(require("./routes"));
const error_1 = require("./middlewares/error");
exports.app = (0, express_1.default)();
// Serve React build
exports.app.use(express_1.default.static(path_1.default.join(__dirname, '../client/dist')));
exports.app.get('/:path(*)', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../client/dist/index.html'));
});
exports.app.use((0, cors_1.default)({ origin: '*' }));
exports.app.use(express_1.default.urlencoded({ extended: true }));
exports.app.use(express_1.default.json());
exports.app.get('/api/test', async (req, res) => {
    res.status(200).send('Congratulations! API is working!');
});
exports.app.use('/api', routes_1.default);
exports.app.use(error_1.errorHandler);
exports.default = exports.app;
//# sourceMappingURL=app.js.map