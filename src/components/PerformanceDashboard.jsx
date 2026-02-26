import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';

const ChartBox = () => (
    <div className="chart-box">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis domain={[0, 1]} type="number" stroke="#fff" ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]} fontSize={10} />
                <YAxis domain={[0, 1]} stroke="#fff" ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]} fontSize={10} />
            </LineChart>
        </ResponsiveContainer>
    </div>
);

const PerformanceDashboard = () => {
    return (
        <div className="panel" style={{ flex: 1 }}>
            <div className="panel-header">4. PERFORMANCE MONITORING PANEL</div>
            <div className="panel-content">
                <div className="chart-grid">
                    <ChartBox />
                    <ChartBox />
                    <ChartBox />
                    <ChartBox />
                </div>
            </div>
        </div>
    );
};

export default PerformanceDashboard;
