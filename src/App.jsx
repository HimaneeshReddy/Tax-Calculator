import { useState } from "react";
import "./App.css";

function App() {
  const [basic, setBasic] = useState("");
  const [total, setTotal] = useState(0);
  const [grade, setGrade] = useState("");
  const [bonus, setBonus] = useState(0);
  const [message, setMessage] = useState("");

  const calculateSalary = () => {
    const bp = Number(basic);

    if (bp <= 0) {
      setMessage("Please enter a valid Basic Pay");
      setTotal(0);
      setGrade("");
      setBonus(0);
      return;
    }

    const da = 0.3 * bp;
    const hra = 0.1 * bp;
    const sa = 0.05 * bp;

    const totalSalary = bp + da + hra + sa;
    setTotal(totalSalary);
    setMessage("");
  };

  const checkGrade = () => {
    if (total < 10000) {
      setGrade("No Grade");
      setMessage("Salary below 10000 is not eligible for grade");
      return;
    }

    if (total >= 10000 && total <= 20000) setGrade("A");
    else if (total >= 20001 && total <= 30000) setGrade("B");
    else if (total >= 30001 && total <= 40000) setGrade("C");
    else if (total > 40000) setGrade("EXC");

    setMessage("");
  };

  const checkBonus = () => {
    if (total < 10000) {
      setBonus(0);
      setMessage("Salary below 10000 is not eligible for bonus");
      return;
    }

    let bp = Number(basic);
    let b = 0;

    if (grade === "A") b = 0.15 * bp;
    else if (grade === "B") b = 0.12 * bp;
    else if (grade === "C") b = 0.06 * bp;
    else if (grade === "EXC") b = 0.05 * bp;

    setBonus(b);
    setMessage("");
  };

  return (
    <div className="app">
      <h2>Employee Tax Calculator</h2>

      <input
        type="number"
        placeholder="Enter Basic Pay"
        onChange={(e) => setBasic(e.target.value)}
      />

      <button onClick={calculateSalary}>Calculate Salary</button>
      <p>Total Salary: {total}</p>

      <button onClick={checkGrade}>Check Grade</button>
      <p>Grade: {grade}</p>

      <button onClick={checkBonus}>Check Bonus</button>
      <p>Bonus: {bonus}</p>

      {message && <p>{message}</p>}
    </div>
  );
}

export default App;
