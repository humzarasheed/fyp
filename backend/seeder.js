import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Booking from "./models/Booking.js";
import Service from "./models/Service.js";
import User from "./models/User.js";
import users from "./data/users.js";
import services from "./data/services.js";
import colors from 'colors';
import extras from "./data/extras.js";
import vehicle_types from "./data/vehicle_types.js";
import service_price from "./data/service_price.js";
import Extra from "./models/Extra.js";
import VehicleType from "./models/VehicleType.js";
import ServicePrice from "./models/ServicePrice.js";

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Service.deleteMany();
        await Extra.deleteMany();
        await Booking.deleteMany();
        await VehicleType.deleteMany();
        await ServicePrice.deleteMany();

        await User.insertMany(users);
        await Service.insertMany(services);
        await Extra.insertMany(extras);
        await VehicleType.insertMany(vehicle_types);
        await ServicePrice.insertMany(service_price);

        console.log(`Database seeding completed successfully!`.green.inverse);
        process.exit();
    } catch (error) {
        console.log(`Error: ${error.message}`.red.inverse);
        process.exit(1);
    }
}

const destroyData = async () => {
    try {
        await User.deleteMany();
        await Service.deleteMany();
        await Extra.deleteMany();
        await Booking.deleteMany();
        await VehicleType.deleteMany();
        await ServicePrice.deleteMany();

        console.log(`Database truncated!`.red.inverse);
        process.exit();
    } catch (error) {
        console.log(`Error: ${error.message}`.red.inverse);
        process.exit(1);
    }
}

if(process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}