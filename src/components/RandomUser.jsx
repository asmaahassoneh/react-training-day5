import { useEffect, useState } from "react";

function RandomUser() {
  const [user, setUser] = useState(null);
  const [userId, setUserId] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUser = async (id) => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`https://dummyjson.com/users/${id}`);
      //  const res = await fetch(`https://randomuser.me/api/`);

      if (!res.ok) throw new Error("User not found");

      const data = await res.json();

      setUser(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch user");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser(userId);
  }, [userId]);

  const nextUser = () => {
    setUserId((prev) => {
      const newId = prev + 1 > 208 ? 1 : prev + 1;
      fetchUser(newId);
      return newId;
    });
  };

  return (
    <div>
      <h1
        style={{ textAlign: "center", fontSize: "35px", marginBottom: "30px" }}
      >
        Random User Fetcher
      </h1>

      {user && !loading && (
        <div className="card">
          <img className="avatar" src={user.image} alt="avatar" />
          <h2>
            {user.firstName} {user.lastName}
          </h2>
          <p>
            {user.address.city}, {user.address.country}
          </p>
        </div>
      )}

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
      {error && <p className="error">❌ {error}</p>}

      <div style={{ textAlign: "center" }}>
        <button onClick={nextUser}>Next User</button>
      </div>
    </div>
  );
}

export default RandomUser;
