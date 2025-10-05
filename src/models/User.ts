import { Document, Schema, model } from "mongoose";

export interface IUser extends Document {
  telegramId: number;
  firstName?: string;
  username?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    telegramId: {
      type: Number,
      required: [true, "Telegram ID is required"],
      unique: true,
    },
    firstName: { type: String },
    username: { type: String },
  },
  {
    timestamps: true, // автоматически создаст createdAt и updatedAt
  }
);

export const User = model<IUser>("User", userSchema);
