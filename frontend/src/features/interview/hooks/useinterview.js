import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api"
import { useContext, useEffect, useCallback } from "react"
import { InterviewContext } from "../Interview.context.jsx"
import { useParams } from "react-router"


export const useInterview = () => {

    const context = useContext( InterviewContext )
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = useCallback(async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            if (response && response.interviewReport) {
                setReport(response.interviewReport)
                return response.interviewReport
            } else {
                throw new Error("Invalid response format from server")
            }
        } catch (error) {
            console.error("Error generating report:", error)
            alert(`Error: ${error.message || "Failed to generate report"}`)
            throw error
        } finally {
            setLoading(false)
        }
    }, [setLoading, setReport])

    const getReportById = useCallback(async (id) => {
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(id)
            setReport(response.interviewReport)
        } catch (error) {
            console.error("Error fetching report:", error)
        } finally {
            setLoading(false)
        }
        return response?.interviewReport
    }, [setLoading, setReport])




    const getReports = useCallback(async () => {
        console.log("getReports STARTED")
        setLoading(true)
        try {
            const response = await getAllInterviewReports()
            console.log("API RESPONSE:", response)
            setReports(response.interviewReports)
        } catch (error) {
            console.error("GET REPORTS ERROR:", error)
        } finally {
            console.log("getReports FINISHED")
            setLoading(false)
        }
    }, [setLoading, setReports])






    const getResumePdf = useCallback(async (interviewReportId) => {
        setLoading(true)
        let response = null
        try {
            response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
        catch (error) {
            console.error("Error generating PDF:", error)
        } finally {
            setLoading(false)
        }
    }, [setLoading])



    useEffect(() => {
        console.log("useInterview mounted")
        console.log("interviewId:", interviewId)

        if (interviewId) {
            console.log("Fetching single report...")
            getReportById(interviewId)
        } else {
            console.log("Fetching all reports...")
            getReports()
        }
    }, [interviewId, getReportById, getReports])
return { 
      loading,
      report, 
      reports,
      generateReport, 
      getReportById, 
      getReports, 
      getResumePdf }
}