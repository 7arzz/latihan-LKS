import { useState, useEffect } from "react";

const API = "http://127.0.0.1:8000/api";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [isRegister, setIsRegister] = useState(false);

  // State Auth
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // State Task
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("sedang");

  // Ambil data task otomatis saat token tersedia
  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  const fetchTasks = async () => {
    const res = await fetch(`${API}/tasks`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    if (res.ok) setTasks(await res.json());
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    const endpoint = isRegister ? "/register" : "/login";
    const body = isRegister ? { name, email, password } : { email, password };

    const res = await fetch(`${API}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.message || "Terjadi kesalahan");
      return;
    }

    localStorage.setItem("token", data.token);
    setToken(data.token);
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleLogout = async () => {
    await fetch(`${API}/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    localStorage.removeItem("token");
    setToken("");
    setTasks([]);
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const res = await fetch(`${API}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      body: JSON.stringify({ title, priority }),
    });

    if (res.ok) {
      setTitle("");
      setPriority("sedang");
      fetchTasks();
    }
  };

  const toggleDone = async (task) => {
    await fetch(`${API}/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      body: JSON.stringify({ is_done: !task.is_done }),
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    fetchTasks();
  };

  // Tampilan Login / Register
  if (!token) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <form
          onSubmit={handleAuth}
          className="bg-white p-6 rounded-xl shadow w-full max-w-sm space-y-4"
        >
          <h1 className="text-xl font-bold text-center">
            {isRegister ? "Daftar Akun" : "Login TaskSimple"}
          </h1>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {isRegister && (
            <input
              type="text"
              placeholder="Nama"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />

          <input
            type="password"
            placeholder="Password (min. 6)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700">
            {isRegister ? "Daftar" : "Masuk"}
          </button>

          <p className="text-sm text-center text-slate-600">
            {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
              className="text-blue-600 underline"
            >
              {isRegister ? "Login" : "Daftar"}
            </button>
          </p>
        </form>
      </div>
    );
  }

  // Tampilan Dashboard Task
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">TaskSimple</h1>
          <button
            onClick={handleLogout}
            className="text-sm text-red-600 hover:underline"
          >
            Logout
          </button>
        </div>

        {/* Form Tambah Task */}
        <form onSubmit={addTask} className="flex gap-2">
          <input
            type="text"
            placeholder="Tulis tugas baru..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 border p-2 rounded"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="tinggi">Tinggi</option>
            <option value="sedang">Sedang</option>
            <option value="rendah">Rendah</option>
          </select>
          <button className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700">
            Tambah
          </button>
        </form>

        {/* Daftar Task */}
        <ul className="space-y-2">
          {tasks.length === 0 && (
            <p className="text-center text-slate-400 text-sm">
              Belum ada tugas.
            </p>
          )}
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between border p-3 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.is_done}
                  onChange={() => toggleDone(task)}
                  className="w-4 h-4"
                />
                <span
                  className={task.is_done ? "line-through text-slate-400" : ""}
                >
                  {task.title}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-200 capitalize">
                  {task.priority}
                </span>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 text-sm hover:underline"
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
