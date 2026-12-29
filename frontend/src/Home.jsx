function Home() {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Hero Section */}
      <section className="bg-slate-900 px-4 py-16 text-center text-white md:px-6 md:py-20">
        <h1 className="text-3xl font-bold md:text-4xl">
          Study Smarter, Not Harder!
        </h1>

        <p className="mt-4 text-slate-300">
          Manage assignments and plan your study time easily.
        </p>

        <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white">
          Get Started
        </button>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 gap-6 p-8 md:grid-cols-2">
        <div className="rounded-xl bg-blue-100 p-8 shadow">
          <h2 className="text-2xl font-bold">Assignments</h2>
          <p className="mt-3">
            Manage your tasks and deadlines easily.
          </p>
        </div>

        <div className="rounded-xl bg-purple-100 p-8 shadow">
          <h2 className="text-2xl font-bold">Study Planner</h2>
          <p className="mt-3">
            Plan your daily study schedule.
          </p>
        </div>

      </section>

      {/* Footer */}
      <footer className="bg-slate-900 p-5 text-center text-white">
        © 2026 SmartStudy. All rights reserved.
      </footer>

    </div>
  )
}

export default Home