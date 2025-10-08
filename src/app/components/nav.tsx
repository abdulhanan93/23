'use client'

import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="flex gap-6 p-4 bg-black bg-opacity-60 text-white fixed w-full z-10">
      <Link href="/" className="hover:text-yellow-400">Home</Link>
      <Link href="/about" className="hover:text-yellow-400">About</Link>
      <Link href="/projects" className="hover:text-yellow-400">Projects</Link>
      <Link href="/contact" className="hover:text-yellow-400">Contact</Link>
    </nav>
  )
}
