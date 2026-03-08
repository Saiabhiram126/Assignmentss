import React, { useState } from 'react';
import styled from 'styled-components';

const Tracker = styled.div`
  max-width: 400px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

const Heading = styled.h3`
  color: blue;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const Input = styled.input`
  padding: 8px;
  border-radius: 5px;
  border: 1px solid lightgray;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 10px;

  &:focus {
    border-color: green;
    outline: none;
  }
`;

const Button = styled.button`
  background-color: #007acc;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 10px;

  &:hover {
    background-color: #005f99;
  }
`;

const Error = styled.p`
  color: red;
  font-weight: bold;
  text-align: center;
`;

const Info = styled.div`
  margin-top: 20px;
  padding: 10px;
  background-color: #f9f9f9;
  border-radius: 5px;
`;

function EmployeeSkillTrackerStyled() {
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
    <Tracker>
      <Heading>Employee Skill Tracker</Heading>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
        <div>
          <label>Primary Skill:</label>
          <Input
            type="text"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="Enter your primary skill"
          />
        </div>
        <Button type="submit">Submit</Button>
        <Button type="button" onClick={handleReset}>Reset</Button>
      </form>
      {error && <Error>{error}</Error>}
      {submittedData && (
        <Info>
          <h4>Submitted Information:</h4>
          <p>Name: {submittedData.name}</p>
          <p>Skill: {submittedData.skill}</p>
          <p>{getMessage(submittedData.skill)}</p>
        </Info>
      )}
    </Tracker>
  );
}

export default EmployeeSkillTrackerStyled;