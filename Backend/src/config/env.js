import "dotenv/config";

const issues = [];
const nodeEnv = process.env.NODE_ENV ?? "development";
const port = process.env.PORT === undefined ? 8000 : Number(process.env.PORT);

if (!["development", "production", "test"].includes(nodeEnv)) {
    issues.push("  - NODE_ENV: Invalid enum value");
}
if (!Number.isInteger(port) || port <= 0) {
    issues.push("  - PORT: Number must be a positive integer");
}

const required = (key, message, minLength = 1) => {
    const value = process.env[key];
    if (typeof value !== "string" || value.length < minLength) {
        issues.push(`  - ${key}: ${message}`);
    }
    return value;
};

const values = {
    NODE_ENV: nodeEnv,
    PORT: port,
    MONGO_URI: required("MONGO_URI", "MONGO_URI is required"),
    JWT_SECRET: required("JWT_SECRET", "JWT_SECRET must be at least 16 chars", 16),
    GEMINI_API_KEY: required("GEMINI_API_KEY", "GEMINI_API_KEY is required"),
    GROQ_API_KEY: required("GROQ_API_KEY", "GROQ_API_KEY is required"),
    TAVILY_API_KEY: required("TAVILY_API_KEY", "TAVILY_API_KEY is required"),
    RESEND_API_KEY: required("RESEND_API_KEY", "RESEND_API_KEY is required"),
    CLIENT_URL: required("CLIENT_URL", "CLIENT_URL is required"),
    SERVER_URL: required("SERVER_URL", "SERVER_URL is required"),
    MAIL_FROM: process.env.MAIL_FROM,
};

if (issues.length > 0) {
    throw new Error(`Invalid environment configuration:\n${issues.join("\n")}`);
}

export const env = values;

export default env;
