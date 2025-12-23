"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    app: {
        port: parseInt(process.env.PORT ?? '3000', 10),
    },
    wordpress: {
        baseUrl: process.env.WORDPRESS_BASE_URL ?? '',
        username: process.env.WORDPRESS_USERNAME ?? '',
        appPassword: process.env.WORDPRESS_APP_PASSWORD ?? '',
    },
    database: {
        host: process.env.DB_HOST ?? 'localhost',
        port: parseInt(process.env.DB_PORT ?? '3306', 10),
        username: process.env.DB_USERNAME ?? '',
        password: process.env.DB_PASSWORD ?? '',
        name: process.env.DB_NAME ?? 'contentportus',
    },
    gemini: {
        apiKey: process.env.GEMINI_API_KEY ?? '',
    },
});
//# sourceMappingURL=configuration.js.map