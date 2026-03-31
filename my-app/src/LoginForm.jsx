import React, { useState, useRef } from 'react';

function LoginForm() {
  const [name, setName] = useState('');

  return (
    <div>
      <h2>Controlled Input</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* THIS LINE IS IMPORTANT */}
      <UncontrolledInput />
    </div>
  );
}

function UncontrolledInput() {
  const nameRef = useRef(null);

  function handleSubmit() {
    alert(nameRef.current.value);
  }

  return (
    <div>
      <h2>Uncontrolled Input</h2>

      <input ref={nameRef} defaultValue="Type here" />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default LoginForm;