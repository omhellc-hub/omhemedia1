import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-spotifyBlack text-spotifyWhite">
      <h1 className="text-2xl font-bold">omhemedia</h1>
      <div className="space-x-4">
        <Link href="/">Ana Sayfa</Link>
        <Link href="/order">Sipariş</Link>
        <Link href="/contact">İletişim</Link>
        <Link href="/dashboard">Panel</Link>
      </div>
    </nav>
  )
}
