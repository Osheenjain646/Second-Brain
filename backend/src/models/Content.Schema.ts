import mongoose, { Document, Schema, Types } from "mongoose";

const contentTypes = ['audio', 'video', 'article', 'image', 'pdf', 'text', 'twitter', 'website', 'youtube'];

interface IContent extends Document {
  link?: string;
  fileUrl?: string;
  fileName?: string;
  fileMimeType?: string;
  title: string;
  userId: Types.ObjectId;
  tags: string[];
  type: typeof contentTypes[number];
  description?: string;
}

const ContentSchema: Schema = new Schema({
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

export default mongoose.model<IContent>('Content', ContentSchema);
