import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setIncome, addExpense } from "../store/expenseSlice";

export function ExpenseTracker() {
  const { income, expenses } = useSelector((state) => state.expense);
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remainingMoney = income - totalExpenses;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || Number(amount) <= 0) return;

    dispatch(addExpense({ name: name.trim(), amount: Number(amount) }));
    setName("");
    setAmount("");
  };

  return (
    <div className="tracker-container">
      {/* Ligne supérieure : Logo + Income */}
      <div className="tracker-header">
        <span className="tracker-logo">Logo</span>
        <div className="tracker-income">
          <label htmlFor="income">Income</label>
          <input
            id="income"
            type="number"
            value={income}
            onChange={(e) => dispatch(setIncome(e.target.value))}
          />
        </div>
      </div>

      {/* Formulaire d'ajout */}
      <form className="tracker-form" onSubmit={handleAdd}>
        <input
          type="text"
          className="pill-input pill-name"
          placeholder="Nom (ex: Tablette)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          className="pill-input pill-amount"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit" className="pill-btn">
          Add
        </button>
      </form>

      {/* Liste des dépenses */}
      <div className="tracker-list">
        {expenses.map((item) => (
          <div key={item.id} className="tracker-row">
            <span>{item.name}</span>
            <span>{item.amount} $</span>
          </div>
        ))}
      </div>

      {/* Résumé en bas */}
      <div className="tracker-summary">
        <div className="tracker-row">
          <span>Total expenses</span>
          <span>{totalExpenses} $</span>
        </div>
        <div className="tracker-row">
          <span>Remaining money</span>
          <span>{remainingMoney} $</span>
        </div>
      </div>
    </div>
  );
}
