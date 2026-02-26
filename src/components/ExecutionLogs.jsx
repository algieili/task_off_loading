import React from 'react';

const ExecutionLogs = () => {
    return (
        <div className="log-section">
            <div className="log-header">Execution Logs:</div>
            <table className="log-table">
                <thead>
                    <tr>
                        <th>Machine ID</th>
                        <th>Task Type</th>
                        <th>Server</th>
                        <th>Latency (ms)</th>
                        <th>Energy (W)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style={{ height: '300px' }}>
                        <td colSpan="5"></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default ExecutionLogs;
