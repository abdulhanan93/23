
import Image from 'next/image'
import Nav from '../components/nav'

export default function ProjectsPage() {
  return (
    <div>
      <Nav />
      <main className="pt-20 p-6">
        <h1 className="text-3xl font-bold mb-6">Our Projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Image src="/brown.jpg" alt="Project 1" width={500} height={350} className="object-cover w-full h-auto" />
          <Image src="/cc.jpg" alt="Project 2" width={500} height={350} className="object-cover w-full h-auto" />
        </div>
      </main>
    </div>
  )
}
