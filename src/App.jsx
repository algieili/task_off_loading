import React, { useState } from 'react';
import TaskGenerationPanel from './components/TaskGenerationPanel';
import DecisionEnginePanel from './components/DecisionEnginePanel';
import ServerExecutionPanel from './components/ServerExecutionPanel';
import PerformanceDashboard from './components/PerformanceDashboard';
import ExecutionLogs from './components/ExecutionLogs';

function App() {
  const [tasks, setTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);
  const [decision, setDecision] = useState(null);
  const [execution, setExecution] = useState(null);

  const handleGenerateTask = (taskParams) => {
    setCurrentTask(taskParams);
    setDecision({ status: 'calculating' });

    setTimeout(() => {
      setDecision({
        status: 'done',
        gbfs: '-',
        pso: '-',
        final: '-',
        reason: ''
      });
      setExecution({ status: 'idle' });
    }, 2000);
  };

  return (
    <div className="dashboard-container">
      <div className="left-column">
        <TaskGenerationPanel onGenerate={handleGenerateTask} />
        <DecisionEnginePanel decision={decision} currentTask={currentTask} />
        <ServerExecutionPanel execution={execution} />
      </div>
      <div className="right-column">
        <PerformanceDashboard />
        <ExecutionLogs />
      </div>
    </div>
  );
}

export default App;
