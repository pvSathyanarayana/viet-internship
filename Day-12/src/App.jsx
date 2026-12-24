import { useState } from 'react';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');

  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((total, item) => total + item.amount, 0);

  const expenses = transactions
    .filter(item => item.type === 'expense')
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expenses;

  function addTransaction(event) {
    event.preventDefault();

    if (!title.trim() || Number(amount) <= 0) {
      alert('Please enter valid details!');
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      type: type
    };

    setTransactions([...transactions, newTransaction]);
    setTitle('');
    setAmount('');
  }

  function deleteTransaction(id) {
    setTransactions(
      transactions.filter(item => item.id !== id)
    );
  }

  return (
    <div className="app">
      <header>
        <h1>My Expense Tracker</h1>
        <p>Manage your money smartly!</p>
      </header>

      <main>
        <section className="balance-card">
          <h3>Total Balance</h3>
          <h1>₹{balance.toFixed(2)}</h1>
        </section>

        <section className="summary">
          <div className="income-card">
            <h3>Total Income</h3>
            <h2>₹{income.toFixed(2)}</h2>
          </div>

          <div className="expense-card">
            <h3>Total Expenses</h3>
            <h2>₹{expenses.toFixed(2)}</h2>
          </div>
        </section>

        <section className="form-card">
          <h2>Add Transaction</h2>

          <form onSubmit={addTransaction}>
            <input
              type="text"
              placeholder="Enter description"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
            />

            <select
              value={type}
              onChange={e => setType(e.target.value)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <button type="submit">Add Transaction</button>
          </form>
        </section>

        <section className="history">
          <h2>Transaction History</h2>

          {transactions.length === 0 ? (
            <p>No transactions yet. Add your first transaction!</p>
          ) : (
            transactions.map(item => (
              <div className="transaction" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.type}</p>
                </div>

                <div>
                  <strong className={item.type}>
                    {item.type === 'income' ? '+' : '-'}
                    ₹{item.amount.toFixed(2)}
                  </strong>

                  <button
                    className="delete-button"
                    onClick={() => deleteTransaction(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>

      <footer>
        <p>Created with React | Day-12 Internship Task</p>
      </footer>
    </div>
  );
}

export default App;