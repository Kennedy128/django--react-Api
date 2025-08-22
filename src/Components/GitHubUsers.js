import { useState, useEffect } from "react";
import axios from "axios";

function GitHubUsersAxios() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://api.github.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>⏳ Loading users...</p>;
  if (error) return <p>❌ Error: {error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">👤 GitHub Users (Axios)</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id} className="my-2">
            <img src={user.avatar_url} alt={user.login} width="50" className="inline rounded-full" />
            <span className="ml-2">{user.login}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GitHubUsersAxios;
