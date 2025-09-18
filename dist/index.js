"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const app_1 = require("./app");
const db_1 = require("./db/db");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const server = http_1.default.createServer(app_1.app);
const PORT = 8080;
(0, db_1.initDB)().then(() => {
    server.listen(PORT, () => {
        console.log(`Listening to port ${PORT}`);
    });
});
//# sourceMappingURL=index.js.map