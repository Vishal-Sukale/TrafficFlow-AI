import { useState } from "react";

import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  // Demo Credentials

  const demoEmail = "admin@gmail.com";

  const demoPassword = "admin123";

  const handleLogin = () => {

    if (

      email === demoEmail &&

      password === demoPassword

    ) {

      navigate("/dashboard");

    }

    else {

      setError("Invalid Email or Password");

    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">

      <div className="bg-[#1e293b] w-full max-w-md p-10 rounded-3xl shadow-2xl border border-slate-700">

        {/* Logo */}

        <div className="text-center mb-8">

          <h1 className="text-5xl font-bold text-white">

            🚦

          </h1>

          <h2 className="text-3xl font-bold text-white mt-4">

            TrafficFlow AI Pro

          </h2>

          <p className="text-slate-400 mt-2">

            Smart City Traffic Intelligence

          </p>

        </div>

        {/* Email */}

        <div className="mb-5">

          <label className="block text-slate-300 mb-2">

            Email

          </label>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-600 text-white outline-none focus:border-blue-500"
          />

        </div>

        {/* Password */}

        <div className="mb-6">

          <label className="block text-slate-300 mb-2">

            Password

          </label>

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-600 text-white outline-none focus:border-blue-500"
          />

        </div>

        {/* Error */}

        {error && (

          <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-xl mb-5 text-center">

            {error}

          </div>

        )}

        {/* Login Button */}

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 p-4 rounded-xl font-bold text-white text-lg"
        >
          Login
        </button>

      </div>

    </div>
  )
}

export default Login