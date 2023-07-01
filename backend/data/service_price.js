import mongoose from "mongoose";

const service_prices = [
  {
    service: new mongoose.Types.ObjectId(),
    vehicleType: new mongoose.Types.ObjectId(),
    price: 1000,
  },
  {
    service: new mongoose.Types.ObjectId(),
    vehicleType: new mongoose.Types.ObjectId(),
    price: 1999,
  },
  {
    service: new mongoose.Types.ObjectId(),
    vehicleType: new mongoose.Types.ObjectId(),
    price: 2999,
  },
  {
    service: new mongoose.Types.ObjectId(),
    vehicleType: new mongoose.Types.ObjectId(),
    price: 2599,
  },
  {
    service: new mongoose.Types.ObjectId(),
    vehicleType: new mongoose.Types.ObjectId(),
    price: 2899,
  },
  {
    service: new mongoose.Types.ObjectId(),
    vehicleType: new mongoose.Types.ObjectId(),
    price: 2999,
  },
  {
    service: new mongoose.Types.ObjectId(),
    vehicleType: new mongoose.Types.ObjectId(),
    price: 1899,
  },
];

export default service_prices;
