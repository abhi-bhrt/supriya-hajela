import "server-only";

import mongoose, { Schema, type Model } from "mongoose";

export interface StoryFields {
  url: string;
  public_id: string;
  resource_type: "image" | "video";
  createdAt: Date;
  expireAt: Date;
  caption?: string;
}

const storySchema = new Schema<StoryFields>(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },
    public_id: {
      type: String,
      required: true,
      trim: true,
    },
    resource_type: {
      type: String,
      enum: ["image", "video"],
      default: "image",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    expireAt: {
      type: Date,
      required: true,
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 200,
    },
  },
  { timestamps: true },
);

storySchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

const StoryModel =
  (mongoose.models.story as Model<StoryFields> | undefined) ??
  mongoose.model<StoryFields>("story", storySchema);

export default StoryModel;
