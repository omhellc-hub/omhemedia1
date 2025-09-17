import Link from 'next/link'

export default function Packages() {
  const packages = [
    { title: '3K Streams', price: 30 },
    { title: '5K Streams', price: 50 },
    { title: '10K Streams', price: 90 }
  ]

  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-10">Choose Your Package</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {packages.map((pkg, i) => (
          <div key={i} className="bg-white text-black rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-2">{pkg.title}</h3>
            <p className="text-2xl font-bold mb-6">${pkg.price}</p>
            <Link href="/order" className="px-6 py-2 rounded-xl bg-spotifyGreen text-white font-semibold">Satın Al</Link>
          </div>
        ))}
      </div>
    </section>
  )
}
