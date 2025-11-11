import React, { useState } from 'react';
import WorkSelector from './WorkSelector';
import ReportDisplay from './ReportDisplay';

const ReportGenerator: React.FC = () => {
  const [selectedWork, setSelectedWork] = useState<string[]>([]);
  const [report, setReport] = useState<string>('');

  const handleGenerate = () => {
    if (!selectedWork || selectedWork.length === 0) {
      setReport('No work selected.');
      return;
    }

    // Групуємо однакові рядки та рахуємо кількість
    const counts = selectedWork.reduce<Record<string, number>>((acc, item) => {
      acc[item] = (acc[item] || 0) + 1;
      return acc;
    }, {});

    const lines = ['FPV Цифра'];
    for (const [title, qty] of Object.entries(counts)) {
      lines.push(`${title} - ${qty}`);
    }

    setReport(lines.join('\n'));
  };

  const handleClear = () => {
    setSelectedWork([]);
    setReport('');
  };

  return (
    <div style={{ maxWidth: 720, margin: '16px auto', padding: 12 }}>
      <h1 style={{ marginBottom: 12 }}>Report Generator</h1>

      <WorkSelector onWorkSelect={setSelectedWork} />

      <div style={{ marginTop: 12 }}>
        <button
          onClick={handleGenerate}
          disabled={selectedWork.length === 0}
          style={{ padding: '8px 12px' }}
        >
          Generate Report
        </button>
        <button onClick={handleClear} style={{ marginLeft: 8, padding: '8px 12px' }}>
          Clear
        </button>
      </div>

      <div style={{ marginTop: 16 }}>
        <ReportDisplay reportData={report} />
      </div>
    </div>
  );
};

export default ReportGenerator;