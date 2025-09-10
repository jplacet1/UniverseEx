import Link from "next/link";

export function Header() {
  return (
<header className="fixed top-0 left-0 w-full h-16 backdrop-blur-md bg-black/40 border-b border-zinc-700 z-50">
  <div className="container mx-auto flex justify-between items-center h-16 px-6">
    <div className="text-indigo-400 font-bold text-xl">✦UniverseEx</div>
    <nav className="flex gap-6 text-zinc-200">
      <a href="#" className="hover:text-indigo-400 transition">Home</a>
      <a href="#" className="hover:text-indigo-400 transition">Rovers</a>
      <a href="#" className="hover:text-indigo-400 transition">Gallery</a>
      <a href="#" className="hover:text-indigo-400 transition">About</a>
    </nav>
  </div>
</header>
  )
}
