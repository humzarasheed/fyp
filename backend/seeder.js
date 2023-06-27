import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Booking from "./models/Booking.js";
import Service from "./models/Service.js";
import User from "./models/User.js";
import users from "./data/users.js";
import services from "./data/services.js";
import colors from 'colors';
import extras from "./data/extras.js";
import Extra from "./models/Extra.js";

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Service.deleteMany();
        await Extra.deleteMany();
        await Booking.deleteMany();

        await User.insertMany(users);
        await Service.insertMany(services);
        await Extra.insertMany(extras);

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