import Link from "next/link";

export default function Header() {
  return (
    <nav className="flex items-center gap-6 p-4 bg-gray-100 dark:bg-gray-800 shadow-md">
      <Link
        href="/"
        className="text-gray-800 dark:text-gray-200 font-medium hover:text-blue-500 transition"
      >
        Home
      </Link>
      <Link
        href="/login"
        className="text-gray-800 dark:text-gray-200 font-medium hover:text-blue-500 transition"
      >
        Login
      </Link>
      <Link
        href="/contact"
        className="text-gray-800 dark:text-gray-200 font-medium hover:text-blue-500 transition"
      >
        Contact
      </Link>
    </nav>
  );
}
