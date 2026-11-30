import { Schema, model, models, Document, Types } from "mongoose";

export type RevenueType = "SALE" | "REFUND";

export interface IRevenueEntry extends Document {
  order: Types.ObjectId;
  type: RevenueType;
  amount: number;
  createdAt: Date;
}

const revenueEntrySchema = new Schema<IRevenueEntry>(
  {
    order: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    type: { type: String, enum: ["SALE", "REFUND"], required: true },
    amount: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

revenueEntrySchema.index({ createdAt: -1 });

export const RevenueEntry =
  models.RevenueEntry || model<IRevenueEntry>("RevenueEntry", revenueEntrySchema);
