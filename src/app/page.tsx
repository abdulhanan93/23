import Nav from "./components/nav";


export default function HomePage() {
  return (
    <div className="relative h-screen text-white">
      <Nav />

      <div className="absolute inset-0 -z-10">
        <img
          src="/1.png" // Place this image in /public/home-bg.jpg
          alt="Builder Background"
          className="w-full h-full object-cover"
        />
      </div>

      <main className="flex flex-row items-center justify-center h-full text-black px-4">
        <h1 className="text-5xl font-bold mb-6 drop-black-lg">We Build Your Dreams</h1>
        <p className="mb-10 text-3xl drop-shadow">Quality construction by professionals.</p>
        <a href="/projects" className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-full font-semibold transition">
          See Our Work
        </a>
      </main>
    </div>
  )
}
