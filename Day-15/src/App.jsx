import { useState } from 'react';
import './App.css';

function App() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function askAI(event) {
    event.preventDefault();

    if (!question.trim()) {
      setError('Please enter a question.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setAnswer('');

      const response = await fetch('http://localhost:5000/api/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ question })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setAnswer(data.answer);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>🤖 My AI Helper</h1>
        <p>Ask questions and get AI-powered answers</p>
      </header>

      <main>
        <form onSubmit={askAI}>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask me anything..."
            rows="5"
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Thinking...' : 'Ask AI'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading && <p className="loading">AI is thinking...</p>}

        {answer && (
          <section className="answer">
            <h2>AI Answer</h2>
            <p>{answer}</p>
          </section>
        )}
      </main>

      <footer>Day-15 Internship Task | AI Helper</footer>
    </div>
  );
}

export default App;