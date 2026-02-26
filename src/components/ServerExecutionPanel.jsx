import React from 'react';

const ServerExecutionPanel = ({ execution }) => {
    return (
        <div className="panel">
            <div className="panel-header">3. SERVER EXECUTION PANEL</div>
            <div className="panel-content">
                <div className="data-row">
                    <span>Selected Server: -</span>
                </div>
                <div className="data-row">
                    <span>Simulated Proc Time: -</span>
                </div>
                <div className="data-row">
                    <span>Energy Consumption: -</span>
                </div>

                <div className="status-bar">
                    Task Status: Idle
                </div>
            </div>
        </div>
    );
};

export default ServerExecutionPanel;
