import React from 'react';

const DecisionEnginePanel = ({ decision }) => {
    return (
        <div className="panel">
            <div className="panel-header">2. DECISION ENGINE PANEL</div>
            <div className="panel-content">
                <div className="form-group">
                    <label>Params Summary:</label>
                    <textarea className="text-area" readOnly />
                </div>

                <div className="data-row">
                    <span>GBFS Priority Score: -</span>
                </div>
                <div className="data-row">
                    <span>PSO Optimization Score: -</span>
                </div>
                <div className="data-row">
                    <span className="final-decision">Final Decision: -</span>
                </div>

                <div style={{ marginTop: '5px' }}>Decision Reason:</div>
                <textarea className="text-area" style={{ height: '80px' }} readOnly />
            </div>
        </div>
    );
};

export default DecisionEnginePanel;
