const { PDFParse } = require("pdf-parse")
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")



/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {
    console.log("GENERATE INTERVIEW REPORT CONTROLLER")
    console.log("2. file:", req.file)
    console.log("3. body:", req.body)
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Resume file is required." })
        }

        const parser = new PDFParse({ data: req.file.buffer })
        const resumeContent = await parser.getText()

        console.log("4. Resume parsed..")

        const { selfDescription, jobDescription } = req.body

        
        if (!selfDescription || !jobDescription) {
            return res.status(400).json({ message: "Self description and job description are required." })
        }

        console.log("5. Here API calling")

        const interViewReportByAi = await generateInterviewReport({

            

            resume: resumeContent.text,
            selfDescription,
            jobDescription
        })

        //checking what report ai is generating 
        console.log("========== AI RESPONSE ==========");
        console.log(JSON.stringify(interViewReportByAi, null, 2));

        console.log("Technical:", interViewReportByAi.technicalQuestions);
        console.log("Behavioral:", interViewReportByAi.behavioralQuestions);
        console.log("Skill gaps:", interViewReportByAi.skillGaps);
        console.log("Preparation:", interViewReportByAi.preparationPlan);
        console.log("================================");
        

         console.log("AI REPORT:", interViewReportByAi)
         console.log("AI TITLE:", interViewReportByAi.title)


         console.log("6. AI responce received")

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
            ...interViewReportByAi
        })

        console.log("7. DataBases document created")

        return res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport
        })
    } catch (error) {
        console.error("generateInterViewReportController error:", error)
        return res.status(500).json({
            message: "Failed to generate interview report.",
            error: error.message
        })
    }
}






/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {
    

    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = { generateInterViewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController }