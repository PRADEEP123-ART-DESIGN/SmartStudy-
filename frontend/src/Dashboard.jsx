function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-slate-900">
        Student Dashboard
      </h1>

      <p className="mt-4 text-slate-600">
        Welcome to your SmartStudy Dashboard!
      </p>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">

      <div className="rounded-xl bg-blue-100 p-5 shadow">
        <h2 className="text-xl font-bold">Total Tasks</h2>
        <p className="mt-2 text-2xl">12</p>
      </div>

      <div className="rounded-xl bg-yellow-100 p-5 shadow">
        <h2 className="text-xl font-bold">Pending Tasks</h2>
        <p className="mt-2 text-2xl">5</p>
      </div>
 
      <div className="rounded-xl bg-green-100 p-5 shadow">
        <h2 className="text-xl font-bold">Completed Tasks</h2>
        <p className="mt-2 text-2xl">7</p>
      </div>

</div>

      <div className="mt-6 rounded-xl bg-white p-6 shadow">
        <h2 className="text-xl font-bold">My Assignments</h2>
        <p>Manage your pending assignments here.</p>
      </div>
    </div>
  )
}

export default Dashboard