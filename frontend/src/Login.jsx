function Login() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-md rounded-xl bg-white p-8 shadow">
        <h1 className="text-3xl font-bold text-slate-900">
          Login to SmartStudy
        </h1>

        <input
          type="email"
          placeholder="Enter your email"
          className="mt-6 w-full rounded-lg border p-3"
        />

        <input
          type="password"
          placeholder="Enter your password"
          className="mt-4 w-full rounded-lg border p-3"
        />

        <button className="mt-6 w-full rounded-lg bg-blue-600 p-3 text-white">
          Login
        </button>
      </div>
    </div>
  )
}

export default Login