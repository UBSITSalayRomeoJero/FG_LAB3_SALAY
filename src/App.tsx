import { useState } from "react";
import Header from "./Header";
import Student from "./Student";
import Footer from "./Footer";
import Button from "./Button";
import "./App.css";

function App() {
  const [students] = useState([
    { name: "Romeo Jero Salay", course: "BSIT", yearLevel: 1 },
    { name: "Mara Niere", course: "BSIT", yearLevel: 1 },
    { name: "Erika Latawan", course: "BSCS", yearLevel: 2 },
    { name: "Remalyn Viloria", course: "BSCPE", yearLevel: 2 },
    { name: "Neo Blanza", course: "ACT", yearLevel: 2 },
  ]);

  const handleAction = () => {
    alert("Student list is up to date!");
  };

  return (
    <>
      <Header />
      
      <p>Total Students: {students.length}</p>
      <Button label="Verify List" onClick={handleAction} />

      {students.map((student, index) => (
        <Student
          key={index}
          name={student.name}
          course={student.course}
          yearLevel={student.yearLevel}
        />
      ))}
      <Footer />
    </>
  );
}

export default App;