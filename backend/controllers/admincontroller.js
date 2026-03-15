import Agent from "../modles/agentmodel.js"


export default function atbas(text) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const reversedalphbet = "zyxwvutsrqponmlkjihgfedcba";
    let decoded_string = "";
    const lowertext = text.toLowerCase()


    for (let i = 0; i < text.length; i++) {
        let coded_letter = lowertext.charAt(i);
        let letter_index = alphabet.indexOf(coded_letter);
        let decoded_letter = reversedalphbet.charAt(letter_index);
        decoded_string = decoded_string + decoded_letter;
    }
    return decoded_string;
}

export const createAgent = async (req, res) => {
    const { agentCode, fullName, role } = req.body
    const agentexsits = await Agent.findOne({ agentCode })
    try {
        const agent = await Agent.findById(req.user)
        if (!agent) {
            return
        }
        if (!agentCode || !fullName || !role) {
            return res.status(400).json({ message: "Missing one filed or more" })
        }
        if (agentexsits) {
            return res.status(409).json({ message: "duplicate agent with agentCode alredy exsits" })
        }
        const newAgent = {
            agentCode,
            fullName,
            role,
            passwordHash: atbas(fullName)
        }
        const agentSaved = await Agent.create(newAgent)
        res.status(201).json({ message: "agent add seccssfuly", agent: newAgent })
    } catch (error) {
        res.status(400).json({ success: false, message: "Could not add agent." })
    }
}

export const getAllAgents = async (req, res) => {
    try {
        const allUsers = await Agent.find()
        console.log(allUsers);
        res.status(200).json({ users: allUsers })
    } catch (error) {
        res.status(400).json({ message: "Not Allowd" })
    }
}
