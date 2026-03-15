import jwt from "jsonwebtoken"
import Agent from "../modles/agentmodel.js"

export const login = async (req, res) => {
    try {
        const { agentCode, passwordHash } = req.body
        const agent = await Agent.findOne({ agentCode })
        if (!agent || agent.password !== passwordHash) {
            res.status(401).json({ message: "Login error agent code or password is not correct" })
        }
        const token = jwt.sign(
            { id: agent._id, role: agent.role },
            process.env.SECRET_KEY,
            { expiresIn: "1h" }
        );
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 3600000,
            sameSite: 'strict',
        }).status(201).json({
            message: "Login seccessfully, cookie set"
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", data: error.message })
    }
}


export const getCurrenAgent = async (req, res) => {
    try {
        const agent = await Agent.findById(req.user)
        if (!agent) {
            res.status(401).json({ message: "current Agent id not found" })
        }
        res.status(202).json({ message: "successe", agent: agent })
    } catch (error) {
        res.status(400).json({ message: "Error found current agent" })
    }
}