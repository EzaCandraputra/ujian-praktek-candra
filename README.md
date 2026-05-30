**Nama:** Eza Candra Putra  
**Sumber Data:** [JSONPlaceholder API](https://jsonplaceholder.typicode.com)


## Fetch API

Fetch API adalah fitur bawaan JavaScript yang dipakai untuk mengambil data dari server tanpa perlu me-reload halaman. Jadi tampilan bisa diperbarui secara dinamis tanpa mengganggu pengalaman pengguna.

### Kode fetch yang fungsinya buat mengambil data dari API JSONPLACEHOLDER

```javascript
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
```


### 1. `Navbar.jsx`

Komponen ini bertugas menampilkan nama aplikasi dan tagline di bagian paling atas halaman semacam kepala dari seluruh tampilan.

```jsx
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>Velo</h1>
      </div>
      <p>Temukan dan ikuti orang-orang menarik</p>
    </nav>
  );
}
```

---

### 2. `UserCard.jsx`

Ini komponen inti dari aplikasi. Setiap kartu menampilkan nama, username, dan email satu pengguna. Ada juga dua tombol interaktif **Like** dan **Follow** yang statusnya dikelola lewat `UserContext` agar bisa diakses dari mana saja.

```jsx
function UserCard({ user }) {
  const { likedUsers, followedUsers, toggleLike, toggleFollow } = useUser();

  const Liked = likedUsers.includes(user.id);
  const Followed = followedUsers.includes(user.id);

  return (
    <div className={`user-card ${Followed ? "followed" : ""}`}>
      <h2>{user.name}</h2>
      <p className="username">@{user.username}</p>
      <p>{user.email}</p>

      <div className="actions">
        <button
          className={Liked ? "btn-like active" : "btn-like"}
          onClick={() => toggleLike(user.id)}
        >
          {Liked ? "Liked" : "Like"}
        </button>
        <button
          className={Followed ? "btn-follow active" : "btn-follow"}
          onClick={() => toggleFollow(user.id)}
        >
          {Followed ? "Following" : "Follow"}
        </button>
      </div>
    </div>
  );
}
```

### 3. `Footer.jsx`

Komponen penutup yang muncul di paling bawah halaman. Isinya simpel hak cipta dan keterangan bahwa data diambil dari JSONPlaceholder.

```jsx
function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 SocialApp — Dibuat oleh Eza Candra Putra</p>
      <p>Data diambil dari JSONPlaceholder API</p>
    </footer>
  );
}
```

## Implementasi React Hook

### 1. `useState`

`useState` dipakai untuk menyimpan data yang bisa berubah sewaktu-waktu. Setiap kali nilainya berubah, React otomatis memperbarui tampilan jadi kita nggak perlu urusan manual DOM.

```javascript
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

// Di UserContext
const [likedUsers, setLikedUsers] = useState([]);
const [followedUsers, setFollowedUsers] = useState([]);
```

### 2. `useEffect`

`useEffect` dipakai untuk menjalankan sesuatu di luar render misalnya fetching data dari API. Dengan array `[]` di akhir, kode di dalamnya hanya jalan sekali saat komponen pertama kali muncul.

```javascript
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => {
      setUsers(data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
}, []); // [] = hanya berjalan sekali saat komponen mount
```

### 3. `useContext`

Daripada bolak-balik lempar props dari komponen induk ke anak ke cucu, `useContext` memungkinkan kita berbagi data seperti daftar user yang di-like atau di-follow langsung ke komponen mana pun yang butuh.

```javascript
// Membuat context
const UserContext = createContext();

// Provider membungkus komponen
function UserProvider({ children }) {
  const [likedUsers, setLikedUsers] = useState([]);
  const [followedUsers, setFollowedUsers] = useState([]);

  const toggleLike = (id) => {
    setLikedUsers((prev) =>
      prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
    );
  };

  const toggleFollow = (id) => {
    setFollowedUsers((prev) =>
      prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
    );
  };

  return (
    <UserContext.Provider value={{ likedUsers, followedUsers, toggleLike, toggleFollow }}>
      {children}
    </UserContext.Provider>
  );
}

// Menggunakan context di komponen lain
const { likedUsers, toggleLike } = useContext(UserContext);
```

### 4. `useRef`

`useRef` berguna saat kita perlu "menyentuh" elemen HTML secara langsung tanpa memicu re-render. Di sini dipakai untuk otomatis memfokuskan input pencarian saat halaman baru dibuka.

```javascript
const searchRef = useRef(null);

useEffect(() => {
  searchRef.current.focus(); // Fokus otomatis ke input saat halaman dimuat
}, []);

// Penggunaan di JSX
<input ref={searchRef} type="text" placeholder="Cari pengguna..." />
```