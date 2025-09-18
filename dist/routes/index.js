"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authRoute_1 = __importDefault(require("./authRoute"));
const userRoute_1 = __importDefault(require("./userRoute"));
const pokemonRoute_1 = __importDefault(require("./pokemonRoute"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: '/auth',
        route: authRoute_1.default,
    },
    {
        path: '/users',
        route: userRoute_1.default,
    },
    {
        path: '/pokemon',
        route: pokemonRoute_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map