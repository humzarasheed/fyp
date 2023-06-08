import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    booking: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Booking'
    },
    paymentMethod: {
        type: String,
        required: true
    },
    paymentResult: {
        id: {type: String },
        status: {type: String },
        update_time: {type: String },
        email_address: {type: String },
    },
    isPaid: {
        type: Boolean,
        default: false
    },
    totalAmount: {
        type: Number,
        default: 0.0
    },
    taxAmount: {
        type: Number,
        default: 0.0
    },
  },
  {
    timestamps: true,
  }
);

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
