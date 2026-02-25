import { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | Adam King",
  description: "Get in touch with Adam King.",
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-14">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Me</h1>
        <p className="text-lg text-gray-500 max-w-2xl">
          Whether you have a job opportunity, a project idea, or just want to say
          hello — my inbox is always open. Fill out the form below and I&apos;ll get
          back to you as soon as I can.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Contact info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="text-2xl mb-2">📧</div>
            <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
            <a
              href="mailto:adam@example.com"
              className="text-indigo-600 text-sm hover:underline"
            >
              adam@example.com
            </a>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="text-2xl mb-2">💼</div>
            <h3 className="font-semibold text-gray-800 mb-1">LinkedIn</h3>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 text-sm hover:underline"
            >
              linkedin.com/in/adamking
            </a>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="text-2xl mb-2">🐙</div>
            <h3 className="font-semibold text-gray-800 mb-1">GitHub</h3>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 text-sm hover:underline"
            >
              github.com/adamking
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
