import mongoose from "mongoose";

const servicePriceSchema = new mongoose.Schema(
  {
    service: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Service",
    },
    vehicleType: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "VehicleType",
    },
    price: {
      type: Number,
      default: 0.0,
    },
  },
  {
    timestamps: true,
  }
);

const ServicePrice = mongoose.model("ServicePrice", servicePriceSchema);

servicePriceSchema.methods.getServicePrice = async function (
  service,
  vehicleType
) {
  try {
    const priceRecord = await this.findOne({ service, vehicleType });
    return priceRecord ? priceRecord.price : 0;
  } catch (error) {
    throw error;
  }
};

export default ServicePrice;
