import dotenv from "dotenv";
dotenv.config();
import e from "express";
import path from "path";
import dbConnect from "./db/db.js";
import cors from "cors";
const app = e();
import User from "./routes/user.Route.js";
import Content from "./routes/Content.route.js";
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);
const corsOptions = {
    origin: (origin, callback) => {
        // Allow server-to-server / curl requests with no Origin header
        if (!origin)
            return callback(null, true);
        const normalizedOrigin = origin.replace(/\/$/, "");
        if (allowedOrigins.includes("*") ||
            allowedOrigins.includes(normalizedOrigin) ||
            normalizedOrigin.endsWith(".vercel.app")) {
            return callback(null, true);
        }
        console.warn(`CORS blocked for origin: ${origin}`);
        return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
};
app.use(cors(corsOptions));
app.options("/{*splat}", cors(corsOptions));
// Body parser & static uploads
app.use(e.json({ limit: "50mb" }));
app.use("/uploads", e.static(path.join(process.cwd(), "uploads")));
// Health check for Render
app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});
// Routes
app.use("/api/v1", User);
app.use("/api/v1", Content);
// PORT
const PORT = process.env.PORT || 3000;
// Database Connection
dbConnect();
app.listen(PORT, () => {
    console.log(`Server Listen at PORT ${PORT}`);
});
//# sourceMappingURL=index.js.map