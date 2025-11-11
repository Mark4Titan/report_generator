import { WorkItem } from '../types';

export const generateReport = (selectedWork: WorkItem[]): string => {
    if (selectedWork.length === 0) {
        return 'No work selected.';
    }

    const reportLines = selectedWork.map(work => {
        return `Work Title: ${work.title}\nDescription: ${work.description}\nStatus: ${work.status}\n`;
    });

    return reportLines.join('\n');
};