export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 py-8 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <section className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Hi, I'm Your EZIKPE JOHN 👋
        </h1>
        <p className="text-lg md:text-xl mb-6">
          I'm a passionate full-stack developer who loves building web apps with
          Next.js.
        </p>
        <a
          href="/projects"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          View My Projects
        </a>
      </section>
    </main>
  );
}
