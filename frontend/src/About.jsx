function About() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">

        <h1 className="text-3xl font-bold text-slate-900">
          About SmartStudy
        </h1>

        <p className="mt-4 leading-7 text-slate-600">
          SmartStudy is a student productivity platform designed
          to make academic life easier and more organized.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-slate-900">
          Our Features
        </h2>

        <ul className="mt-4 space-y-3 text-slate-600">
          <li>✓ Manage assignments and deadlines</li>
          <li>✓ Organize daily study schedules</li>
          <li>✓ Track pending and completed tasks</li>
          <li>✓ Get AI-powered study suggestions</li>
        </ul>

        <p className="mt-8 rounded-lg bg-blue-50 p-4 text-blue-800">
          Our goal is to help students study smarter and stay organized.
        </p>

      </div>
    </div>
  )
}

export default About