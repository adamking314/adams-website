import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Adam King",
  description: "Learn more about Adam King — developer, hobbies, and personal story.",
};

const interests = [
  { emoji: "🎮", label: "Gaming" },
  { emoji: "🏔️", label: "Hiking" },
  { emoji: "📚", label: "Reading" },
  { emoji: "☕", label: "Coffee" },
  { emoji: "🎸", label: "Guitar" },
  { emoji: "🌍", label: "Traveling" },
];

const values = [
  {
    title: "Continuous Learning",
    body: "Technology evolves fast and I love keeping up. Whether it's a new framework, a design pattern, or a field I've never touched before — I'm always curious.",
  },
  {
    title: "Craftsmanship",
    body: "I care deeply about doing things well. Clean code, thoughtful UI, and reliable systems matter to me just as much as shipping on time.",
  },
  {
    title: "Collaboration",
    body: "The best products are built by diverse teams. I thrive when working closely with designers, product managers, and fellow engineers.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-14 flex flex-col md:flex-row md:items-center gap-10">
        {/* Avatar placeholder */}
        <div className="w-36 h-36 rounded-full bg-indigo-100 flex items-center justify-center text-6xl flex-shrink-0">
          👨‍💻
        </div>
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Me</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Hey there! I&apos;m Adam King — a software developer based in the United
            States with over 7 years of experience building web applications.
            I love crafting experiences that are fast, accessible, and delightful
            to use. When I&apos;m not in front of a computer you&apos;ll find me on a trail,
            strumming my guitar, or deep in a good book.
          </p>
        </div>
      </div>

      {/* My Story */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">My Story</h2>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-4 text-gray-600 leading-relaxed">
          <p>
            I got into coding in high school when I built my first website for a
            school project and immediately got hooked. That curiosity turned into a
            Computer Science degree and, ultimately, a career I genuinely love.
          </p>
          <p>
            Over the years I&apos;ve worked at startups, agencies, and larger tech
            companies — each experience teaching me something new about software,
            people, and process. I&apos;ve shipped everything from scrappy MVPs to
            large-scale platforms used by tens of thousands of people daily.
          </p>
          <p>
            Outside of work, I&apos;m passionate about open source, mentoring
            developers earlier in their careers, and staying curious about what&apos;s
            coming next in tech.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">What I Value</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
            >
              <h3 className="text-lg font-semibold text-indigo-700 mb-2">{v.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Interests &amp; Hobbies</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {interests.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col items-center gap-2 text-center"
            >
              <span className="text-3xl">{item.emoji}</span>
              <span className="text-sm font-medium text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
