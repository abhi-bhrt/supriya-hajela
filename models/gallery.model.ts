import "server-only";

import mongoose, { Schema, type Model } from "mongoose";

export interface GalleryFields {
  url?: string;
  public_id?: string;
  caption?: string;
  category?: string;
  description?: string;
}

const gallerySchema = new Schema<GalleryFields>(
  {
    url: {
      type: String,
      trim: true,
    },
    public_id: {
      type: String,
      trim: true,
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    category: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  { timestamps: true },
);

const Gallery =
  (mongoose.models.gallery as Model<GalleryFields> | undefined) ??
  mongoose.model<GalleryFields>("gallery", gallerySchema);

export default Gallery;
