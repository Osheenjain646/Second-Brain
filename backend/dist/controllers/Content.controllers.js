import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import ContentSchema from "../models/Content.Schema.js";
import CreateHash from "../utils/GenerateLink.js";
import LinkSchema from "../models/Link.Schema.js";
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
function saveUploadedFile(fileData, fileName) {
    const match = fileData.match(/^data:([^;]+);base64,(.+)$/);
    if (!match || !match[2]) {
        throw new Error("Invalid file data format");
    }
    const base64Payload = match[2];
    const buffer = Buffer.from(base64Payload, "base64");
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    const safeBaseName = (fileName || "file")
        .replace(/[^a-zA-Z0-9._-]/g, "_")
        .slice(0, 80);
    const uniqueName = `${crypto.randomUUID()}-${safeBaseName}`;
    const targetPath = path.join(UPLOADS_DIR, uniqueName);
    fs.writeFileSync(targetPath, buffer);
    return `/uploads/${uniqueName}`;
}
export const createContent = async (req, res) => {
    try {
        const { title, type, link, tags, description, fileData, fileName, fileMimeType } = req.body;
        const UserId = req.userId;
        let fileUrl = "";
        if (typeof fileData === "string" && fileData.length > 0) {
            fileUrl = saveUploadedFile(fileData, fileName);
        }
        const content = await ContentSchema.create({
            title,
            type,
            description: description || "",
            link: typeof link === "string" ? link.trim() : "",
            fileUrl,
            fileName: fileName || "",
            fileMimeType: fileMimeType || "",
            tags: Array.isArray(tags) ? tags : [],
            userId: UserId,
        });
        res.status(200).json({
            content,
            message: `Content has Created`,
            contentid: content.id,
        });
    }
    catch (error) {
        console.error("Create content failed:", error);
        res.status(403).json({
            message: `Incorrect Input Data`,
        });
    }
};
export const getContent = async (req, res) => {
    try {
        const UserId = req.userId;
        const content = await ContentSchema.find({
            userId: UserId,
        }).populate("userId", "username");
        res.status(200).json({
            data: content,
        });
    }
    catch (error) {
        res.status(500).json({
            message: `Internal Server Error`,
        });
    }
};
export const deleteContent = async (req, res) => {
    try {
        const UserId = req.userId;
        const contentId = req.params.contentId;
        const deleted = await ContentSchema.findOneAndDelete({
            _id: contentId,
            userId: UserId,
        });
        if (deleted?.fileUrl && deleted.fileUrl.startsWith("/uploads/")) {
            const filePath = path.join(process.cwd(), deleted.fileUrl.replace(/^\//, ""));
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        res.status(200).json({
            message: `Content Delete`,
        });
    }
    catch (error) {
        res.status(500).json({
            message: `Internal Server Error`,
        });
    }
};
export const LinkGenerate = async (req, res) => {
    try {
        const { share } = req.body;
        const userId = req.userId;
        const existingLink = await LinkSchema.findOne({ userId });
        if (!share) {
            if (existingLink)
                await LinkSchema.findOneAndDelete({ userId });
            return res.status(200).json({ message: "Link removed" });
        }
        if (existingLink) {
            return res.status(200).json({ message: existingLink.hash });
        }
        const hash = CreateHash(10);
        await LinkSchema.create({ hash, userId });
        res.status(200).json({ message: hash });
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};
export const shareableLink = async (req, res) => {
    try {
        const shareableHash = req.params.shareableLink;
        const findUser = await LinkSchema.findOne({ hash: shareableHash });
        if (!findUser)
            return res.status(404).json({ message: "Invalid shareable link" });
        const content = await ContentSchema.find({ userId: findUser.userId }).select('-userId');
        res.status(200).json({ data: content });
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};
//# sourceMappingURL=Content.controllers.js.map