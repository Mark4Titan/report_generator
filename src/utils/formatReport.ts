export const formatReport = (reportData: any): string => {
    // Assuming reportData is an object with properties that need to be formatted
    let formattedReport = "Report:\n\n";

    for (const [key, value] of Object.entries(reportData)) {
        formattedReport += `${key}: ${value}\n`;
    }

    return formattedReport;
};