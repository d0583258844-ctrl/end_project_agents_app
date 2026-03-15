import mongoose from "mongoose"

const reportSchema = new mongoose.Schema({
    userId: {
        type: String,
    },
    category: {
        type: String,
        enum: ["intelligence", "logistics", "alert"],
        required: true
    },
    urgency: {
        type: String,
        enum: ["low", "medium", "high"],
        required: true
    },
    message: {
        type: String,
        minlength: 10,
        required: true
    },
    imagePath: {
        type: String,
        // required: false,
        default: "https://i0.wp.com/www.touristisrael.com/wp-content/uploads/2024/12/israel-flag-meaning-2-scaled.jpg?fit=2560%2C1707&ssl=1"
    },
    sourceType: {
        type: String,
        enum: ["form", "csv"]
    }
})

const Report = mongoose.model("Report", reportSchema)

export default Report