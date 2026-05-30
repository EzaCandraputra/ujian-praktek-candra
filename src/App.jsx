import React, { useState, useEffect, useRef } from "react";
import { UserProvider } from "./context/UserContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useRef untuk akses langsung ke elemen input
  const searchRef = useRef(null);

  // useEffect untuk fetch data saat pertama kali render
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  function handleClear() {
    searchRef.current.value = "";
    setSearchQuery("");
    searchRef.current.focus();
  }

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <UserProvider>
      <div className="app">
        <Navbar />

        <main className="main-content">
          <div className="search-bar">
            <input
              ref={searchRef}
              type="text"
              placeholder="Cari user berdasarkan nama..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button onClick={handleClear}>Hapus</button>
          </div>

          {searchQuery && (
            <p className="search-info">
              Hasil pencarian: {filteredUsers.length} user ditemukan
            </p>
          )}

          {loading && <p className="status">Memuat data...</p>}
          {error && <p className="status error">❌ {error}</p>}

          {!loading && !error && filteredUsers.length === 0 && (
            <p className="status">Tidak ada user yang cocok.</p>
          )}

          {!loading && !error && (
            <div className="user-grid">
              {filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          )}
        </main>

        <Footer />
      </div>
    </UserProvider>
  );
}

export default App;