import React from 'react';

const TaskGenerationPanel = ({ onGenerate }) => {
    return (
        <div className="panel">
            <div className="panel-header">1. IOT TASK GENERATION PANEL</div>
            <div className="panel-content">
                <div className="form-group">
                    <label>Machine ID:</label>
                    <input defaultValue="MCH-001" />
                </div>
                <div className="form-group">
                    <label>Temperature (°C):</label>
                    <input defaultValue="50" />
                </div>
                <div className="form-group">
                    <label>CPU Load (%):</label>
                    <input defaultValue="65" />
                </div>
                <div className="form-group">
                    <label>Net Latency (ms):</label>
                    <input defaultValue="25" />
                </div>
                <div className="form-group">
                    <label>Power Usage (W):</label>
                    <input defaultValue="12" />
                </div>
                <div className="form-group">
                    <label>Task Queue:</label>
                    <input defaultValue="5" />
                </div>
                <div className="form-group">
                    <label>Task Type:</label>
                    <select defaultValue="Computation-Intensive">
                        <option>Computation-Intensive</option>
                        <option>Latency-Sensitive</option>
                    </select>
                </div>
                <button className="primary-button" onClick={() => onGenerate({})}>
                    Generate & Offload Task
                </button>
            </div>
        </div>
    );
};

export default TaskGenerationPanel;
