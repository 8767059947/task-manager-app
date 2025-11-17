import mongoose, { Document, Types } from "mongoose";

export interface ITask extends Document {
  title: string;
  description?: string;
  status: string;
  userId: string | Types.ObjectId;
}

const taskSchema = new mongoose.Schema<ITask>({
  title: { type: String, required: true },
  description: String,
  status: { type: String, default: "pending" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model<ITask>("Task", taskSchema);
