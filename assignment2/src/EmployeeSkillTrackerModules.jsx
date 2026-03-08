import React, { useState } from 'react';
import styles from './EmployeeSkillTracker.module.css';

function EmployeeSkillTrackerModules() {
  const [name, setName] = useState('');
  const [skill, setSkill] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !skill) {
      setError('Please fill out all fields.');
      setSubmittedData(null);
      return;
    }
    setError('');
    setSubmittedData({ name, skill });
  };

  const handleReset = () => {
    setName('');
    setSkill('');
    setSubmittedData(null);
    setError('');
  };

  const getMessage = (skill) => {
    if (skill.toLowerCase() === 'react') {
      return 'Excellent choice! React is in high demand.';
    }
    return 'Great! Keep sharpening your skills.';
  };

  return (
    <div className={styles.tracker}>
      <h3>Employee Skill Tracker</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
        <div>
          <label>Primary Skill:</label>
          <input
            type="text"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="Enter your primary skill"
          />
        </div>
        <button type="submit">Submit</button>
        <button type="button" onClick={handleReset}>Reset</button>
      </form>
      {error && <p className={styles.error}>{error}</p>}
      {submittedData && (
        <div className={styles.info}>
          <h4>Submitted Information:</h4>
          <p>Name: {submittedData.name}</p>
          <p>Skill: {submittedData.skill}</p>
          <p>{getMessage(submittedData.skill)}</p>
        </div>
      )}
    </div>
  );
}

export default EmployeeSkillTrackerModules;