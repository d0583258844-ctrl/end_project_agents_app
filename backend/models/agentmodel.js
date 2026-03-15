import mongoose from "mongoose";

const agentSchema = new mongoose.Schema({
    fullName: {
        type: String,
    },
    agentCode: {
        type: String,
    },
    passwordHash: {
        type: String,
    },
    role: {
        type: String,
        enum: ["admin", "agent"],
        default: "agent"
    },
}, { timestamps: { createdAt: true, updatedAt: false }, versionKey: false })

const Agent = mongoose.model("Agent", agentSchema)

export default Agent
