import { useState } from "react";
import AdminPanel from "./AdminPanel";

const UserGateway = () => {
  const users = [
    { name: "Alex", role: "admin", status: "active" },
    { name: "Sam", role: "user", status: "active" },
    { name: "Jordan", role: "user", status: "suspended" },
    { name: "Monali", role: "admin", status: "active" },
    { name: "Taylor", role: "admin", status: "suspended" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const user = users[currentIndex];

  const nextUser = () => {
    setCurrentIndex((prev) => (prev + 1) % users.length);
  };

  const prevUser = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? users.length - 1 : prev - 1
    );
  };

  return (
    <div>
      <h4>User Gateway</h4>
      <p>Welcome {user.name}</p>

      {/* 👇 UI changes based on user */}
      {user.status === "suspended" ? (
        <p> {user.name}: Contact Support</p>
      ) : user.role === "admin" ? (
        <AdminPanel user={user} />
      ) : (
        <p>Admin - {user.name}</p>)}
        <h2>Welcome, {user.name}! Year: {new Date().getFullYear()}</h2>

      {/* 👇 Controls to switch users */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={prevUser}>Previous</button>
        <button onClick={nextUser} style={{ marginLeft: "10px" }}>
          Next
        </button>
      </div>
    </div>
  );
};

export default UserGateway;