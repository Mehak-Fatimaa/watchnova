import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        await dbConnect();

        const newContact = await Contact.create(body);

        return NextResponse.json(
            { message: "Feedback sent successfully", data: newContact },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("API Error (/api/contact):", error);

        let errorMessage = "Failed to send feedback";
        if (error.name === "ValidationError") {
            errorMessage = "Data validation failed. Please check your input.";
        } else if (error.message.includes("selection timeout") || error.message.includes("timed out")) {
            errorMessage = "Database connection timed out. Please check if your IP is whitelisted in MongoDB Atlas.";
        }

        return NextResponse.json(
            {
                message: errorMessage,
                error: error.message,
                code: error.name
            },
            { status: 500 }
        );
    }
}
