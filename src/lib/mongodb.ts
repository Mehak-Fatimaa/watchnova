import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;


let cached = (global as any).mongoose;

if (!cached) {
    cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
    if (!MONGODB_URI) {
        throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
    }

    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        console.log("Connecting to MongoDB...");
        cached.promise = mongoose.connect(MONGODB_URI!, opts)
            .then((mongoose) => {
                console.log("Successfully connected to MongoDB");
                return mongoose;
            })
            .catch((error) => {
                console.error("MongoDB connection error:", error);
                cached.promise = null; // Reset promise so next request can retry
                throw error;
            });
    }

    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null; // Ensure promise is reset on await failure too
        throw e;
    }

    return cached.conn;
}

export default dbConnect;
