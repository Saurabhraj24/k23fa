import React, { useState } from 'react';

const Withoutusecontext = () => {
  const [subject, setSubject] = useState("React");

  return (
    <div>
      <h2>This is the first component and passing subject as a property to Component A</h2>
      <ComponentA subject={subject} />
    </div>
  );
};

const ComponentA = ({ subject }) => {
  return (
    <div>
      <h2>This is Component A and receiving the property from the parent component</h2>
      <ComponentB subject={subject} />
    </div>
  );
};

const ComponentB = ({ subject }) => {
  return (
    <div>
      <h2>This is Component B and receiving the property from Component A</h2>
      <h2>Hello, I am studying the subject: {subject}</h2>
    </div>
  );
};

export default Withoutusecontext;
