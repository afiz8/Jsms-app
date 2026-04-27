import { saveAs } from 'file-saver'; // Note: npm i file-saver if not present

const ReportGenerator = ({ data, type = 'csv', filename = 'jsms-report' }) => {
  const exportCSV = () => {
    const headers = Object.keys(data[0] || {}).join(',');
    const csv = [headers, ...data.map(row => Object.values(row).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `${filename}.csv`);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    saveAs(blob, `${filename}.json`);
  };

  return (
    <div className="flex gap-3 p-2">
      <button onClick={exportCSV} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
        📊 Download CSV
      </button>
      <button onClick={exportJSON} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
        💾 JSON
      </button>
    </div>
  );
};

export default ReportGenerator;
