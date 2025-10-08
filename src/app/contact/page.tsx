import Nav from "../components/nav";


export default function ContactPage() {
  return (
    <div>
      <Nav />
      <main className="pt-20 p-6 max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-2 border border-gray-300 rounded" />
          <input type="email" placeholder="Your Email" className="w-full p-2 border border-gray-300 rounded" />
          <textarea placeholder="Your Message" className="w-full p-2 border border-gray-300 rounded" rows={5}></textarea>
          <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded">
            Send Message
          </button>
        </form>
      </main>
    </div>
  )
}
