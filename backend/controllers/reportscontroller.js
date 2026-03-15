import Reports from "../modles/reportmodel.js"



export const createReport = async (req, res) => {
    res.send("Hello world from report controller")
}

export const getAllReports = async (req, res) => {
    try {
        
    } catch (error) {
        
    }
}



// export const getReports = async (req, res) => {
//     try {
//         let filter = {};
//         if (req.agent.role !== "Agent" && req.agent.role !== "Admin") {
//             res.status(402).json({ message: "Role is not valid" })
//         }

//         if (req.agent.role === "Agent") {
//             filter.agentId = req.agent.id;
//         }

//         if (req.query.category) { filter.category = req.query.category }
//         if (req.query.urgency) { filter.urgency = req.query.urgency }

//         const reports = await Reports.find(filter)

//         res.status(200).json({ reports })
//     } catch (error) {
//         res.status(500).json({ message: "Error retrieving data" })
//     }
// }

// export const createReport = async (req, res) => {
//     try {
//         const {category, urgency, message} = req.body

//         const newReport = {
//             category,
//             urgency,
//             message,
//             agentId: req.agent.id,
//             sourceType: "form"
//         }
//         const reportSaved = await Reports.create(newReport)
//         res.status(201).json({message: "created", info: reportSaved})
//     } catch (error) {
//         res.status(400).json({message: "error in createing report"})
//     }
// }


