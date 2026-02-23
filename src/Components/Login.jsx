import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
const [showPassword, setShowPassword] = useState(false);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Only proceed if credentials match for successful login
    if (form.username === "testuser" && form.password === "Test123") {
      setError("");

      try {
        const response = await fetch(
          "https://backend.jotish.in/backend_dev/gettabledata.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: "test", password: "123456" }), // API credentials
          }
        );

        const data = await response.json();
        console.log("output = ", data);
        if (data.Error) {
          setError(data.ErrorDescription);
        } else {
          const tableArray = data.TABLE_DATA?.data || [];
          // Redirect to List page and pass the fetched data
          navigate("/list", { state: { data: tableArray } });
        }
      } catch (err) {
        setError("Failed to fetch data from API");
        console.error(err);
      }
    } else {
      setError("Wrong username or password!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-400">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

<div>
  <label className="block text-sm font-medium mb-1">Password</label>
  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      value={form.password}
      onChange={handleChange}
      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    />
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-500"
    >
      {showPassword ? "Hide" : "View"}
    </button>
  </div>
</div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        {error && (
          <div className="mt-2 text-red-500">
            <p>{error}</p>
            {error === "Wrong username or password!" && (
              <p className="text-sm text-black mt-1">
                The login details are: <br />
                "username": "testuser",<br />
                "password": "Test123"
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;