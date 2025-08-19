import { useState } from "react";
import "./App.css";

interface Expense {
  id: number;
  detail: string;
  amount: number;
}

function App() {
  const [input, setInput] = useState<number>(0);
  const [spent, setSpent] = useState<number>(0);
  const [detail, setDetail] = useState("");
  const [amount, setAmount] = useState(0);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const remaining = input - spent;

  const addExpense = () => {
    if (!detail || amount <= 0) return;
    const newExpense: Expense = {
      id: expenses.length + 1,
      detail,
      amount,
    };
    setExpenses([...expenses, newExpense]);
    setSpent(spent + amount);
    setDetail("");
    setAmount(0);
  };

  return (
    <div id="wrapper">
    
      <div id="mation" style={{ display: "flex", gap: "10px" }}>
        <div id="totalDiv">
          <input
            type="number"
            placeholder="Enter Total Budget for this month"
            value={input || ""}
            onChange={(e) => setInput(Number(e.target.value))}
            id="total"
          />
        </div>
        <div id="info" style={{ display: "flex", gap: "10px" }}>
          <div>Total: {input}</div>
          <div>Spent: {spent}</div>
          <div>Remaining: {remaining}</div>
        </div>
      </div>

      
      <div id="enterExpense" style={{ marginTop: "20px" }}>
        <input  
          type="text"
          placeholder="Expense Detail"
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
        />
        <input
          type="number"
          placeholder="Expense Amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <button onClick={addExpense}>Add Expense</button>
      </div>

      
      <div id="expenseTracker" style={{ marginTop: "20px" }}>
        <table border={1}>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Info</th>
              <th>Amount</th>
             <th>extrencetreger </th> 
            </tr>
          </thead>
          <tbody>
            {expenses.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ textAlign: "center" }}>
                  No Info / Amount
                </td>
              </tr>
            ) : (
              expenses.map((exp) => (
                <tr key={exp.id}>
                  <td>{exp.id}</td>
                  <td>{exp.detail}</td>
                  <td>{exp.amount}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
