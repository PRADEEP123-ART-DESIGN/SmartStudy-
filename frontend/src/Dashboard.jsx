function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-slate-900">
        Student Dashboard
      </h1>

      <p className="mt-4 text-slate-600">
        Welcome to your SmartStudy Dashboard!
      </p>

      <div className="mt-6 rounded-xl bg-white p-6 shadow">
        <h2 className="text-xl font-bold">My Assignments</h2>
        <p>Manage your pending assignments here.</p>
      </div>
    </div>
  )
}

export default Dashboard