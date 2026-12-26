import mongoose, { Document, Schema, Types } from "mongoose";
const contentTypes = ['audio', 'video', 'article', 'image', 'pdf', 'text', 'twitter', 'website', 'youtube'];
const ContentSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    link: {
        type: String,
        required: false,
        default: ""
    },
    fileUrl: {
        type: String,
        default: ""
    },
    fileName: {
        type: String,
        default: ""
    },
    fileMimeType: {
        type: String,
        default: ""
    },
    type: {
        type: String,
        required: true,
        enum: contentTypes
    },
    tags: {
        type: [String],
        default: []
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    description: {
        type: String,
        default: ""
    }
});
export default mongoose.model('Content', ContentSchema);
//# sourceMappingURL=Content.Schema.js.map