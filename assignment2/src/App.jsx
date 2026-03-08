import React from 'react';
import EmployeeSkillTracker from './EmployeeSkillTracker.jsx';
import EmployeeSkillTrackerModules from './EmployeeSkillTrackerModules.jsx';
import EmployeeSkillTrackerStyled from './EmployeeSkillTrackerStyled.jsx';

function App() {
  return (
    <div>
      <h1>Employee Skill Tracker - Three Versions</h1>
      <h2>Version 1: Plain CSS</h2>
      <EmployeeSkillTracker />
      <h2>Version 2: CSS Modules</h2>
      <EmployeeSkillTrackerModules />
      <h2>Version 3: Styled Components</h2>
      <EmployeeSkillTrackerStyled />
    </div>
  );
}

export default App;