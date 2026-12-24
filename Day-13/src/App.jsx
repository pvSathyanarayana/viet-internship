import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchPosts() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const data = await response.json();

      setPosts(data.slice(0, 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="app">
      <header>
        <h1>React API Data Viewer</h1>
        <p>Fetching data from a free public API</p>
      </header>

      <main>
        <h2>Latest Posts</h2>

        <button onClick={fetchPosts}>Refresh Data</button>

        {loading && <h3 className="loading">Loading posts...</h3>}

        {error && (
          <div className="error">
            <p>Error: {error}</p>
            <button onClick={fetchPosts}>Try Again</button>
          </div>
        )}

        {!loading && !error && (
          <div className="posts">
            {posts.map(post => (
              <div className="post-card" key={post.id}>
                <h3>{post.id}. {post.title}</h3>
                <p>{post.body}</p>
                <small>User ID: {post.userId}</small>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer>
        <p>Day-13 Internship Task | React API Calling</p>
      </footer>
    </div>
  );
}

export default App;