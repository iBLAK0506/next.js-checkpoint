import Link from "next/link";

function Navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-gray-100 dark:bg-gray-900 text-white">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/projects">Projects</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}

export default Navbar;
