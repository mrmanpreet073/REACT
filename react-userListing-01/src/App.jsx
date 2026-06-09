import { useEffect, useState } from "react";



function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10"
        );

        const data = await response.json();

        setUsers(data.data.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Random Users</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px", padding: "20px" }}>
        {users.map((user) => (
          <div key={user.id} style={{ backgroundColor: "#444", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
            <img src={user.picture.medium} alt="" style={{ width: "30%", height: "auto" , borderRadius: "50%" }} />

            <p>
             <b> Name:</b> {user.name.first} {user.name.last}
            </p>

            <p><b>Email:</b> {user.email}</p>

            <p><b>Country:</b> {user.location.country}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
