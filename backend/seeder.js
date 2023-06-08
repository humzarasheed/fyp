import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Booking from "./models/Booking.js";
import Service from "./models/Service.js";
import User from "./models/User.js";
import users from "./data/users.js";
import services from "./data/services.js";
import colors from 'colors';

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await Booking.deleteMany();
        await Service.deleteMany();
        await User.deleteMany();

        await User.insertMany(users);
        await Service.insertMany(services);

        console.log(`Database seeding completed successfully!`.green.inverse);
        process.exit();
    } catch (error) {
        console.log(`Error: ${error.message}`.red.inverse);
        process.exit(1);
    }
}

const destroyData = async () => {
    try {
        await Booking.deleteMany();
        await Service.deleteMany();
        await User.deleteMany();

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