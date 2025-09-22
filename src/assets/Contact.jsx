import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const a = function (e) {
    e.preventDefault();
    setName("Aman");
    setEmail("aman123@gmail.com");
    setAge(26);
  };
  return (
    <div>
      <form>
        <label>Name:</label>
        <input
          type="text"
          name=""
          id=""
          value={name}
          onChange={() => setName(e.target.name)}
        />
        <br /> <br />
        <label>Age:</label>
        <input
          type="number"
          name=""
          id=""
          value={age}
          onChange={() => setName(e.target.age)}
        />
        <br /> <br />
        <label>Email:</label>
        <input
          type="email"
          name=""
          id=""
          value={email}
          onChange={() => setName(e.target.email)}
        />
      </form>
    </div>
  );
};

export default Contact;
