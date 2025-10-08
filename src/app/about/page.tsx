
import Image from 'next/image'
import Nav from '../components/nav'

export default function AboutPage() {
  return (
    <div>
      <Nav />
      <main className="pt-20 p-6">
        <h1 className="text-3xl font-bold mb-6">About Our Company</h1>
        <p className="mb-6">We are a construction company with over 20 years of experience.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Image src="/meeting.jpg" alt="Team" width={400} height={300} className="object-cover w-full h-auto" />
          <Image src="/construction.jpg" alt="Site" width={400} height={300} className="object-cover w-full h-auto" />
          <Image src="/labour.jpg" alt="Tools" width={400} height={300} className="object-cover w-full h-auto" />
        </div>
      </main>
    </div>
  )
}
