import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-indigo-200 uppercase tracking-widest text-sm font-medium mb-4">
            Welcome to my portfolio
          </p>
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Hi, I&apos;m Adam King 👋
          </h1>
          <p className="text-xl text-indigo-100 max-w-2xl mb-10">
            Software developer, problem-solver, and lifelong learner. I build
            things that are useful, intuitive, and well-crafted.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/work"
              className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg shadow hover:shadow-md transition hover:bg-indigo-50"
            >
              View My Work
            </Link>
            <Link
              href="/contact"
              className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-700 transition"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Quick-nav cards */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold text-gray-800 mb-10 text-center">
          Explore
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/work"
            className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition"
          >
            <div className="text-4xl mb-4">💼</div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition mb-2">
              My Work
            </h3>
            <p className="text-gray-500 text-sm">
              Browse my professional experience, roles, and accomplishments.
            </p>
          </Link>
          <Link
            href="/about"
            className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition"
          >
            <div className="text-4xl mb-4">🙋‍♂️</div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition mb-2">
              About Me
            </h3>
            <p className="text-gray-500 text-sm">
              Get to know the person behind the code — interests, values, and more.
            </p>
          </Link>
          <Link
            href="/contact"
            className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition"
          >
            <div className="text-4xl mb-4">✉️</div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition mb-2">
              Contact Me
            </h3>
            <p className="text-gray-500 text-sm">
              Have a question or opportunity? I&apos;d love to hear from you.
            </p>
          </Link>
        </div>
      </section>

      {/* Skills snapshot */}
      <section className="bg-white border-t border-gray-100 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Skills &amp; Technologies
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Node.js",
              "HTML & CSS",
              "Tailwind CSS",
              "Git",
              "REST APIs",
              "SQL",
            ].map((skill) => (
              <span
                key={skill}
                className="bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
