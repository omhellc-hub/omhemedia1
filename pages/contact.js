export default function Contact() {
  return (
    <div className="min-h-screen bg-spotifyBlack text-spotifyWhite flex items-center justify-center p-6">
      <form className="bg-white text-black p-6 rounded-2xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">İletişim</h1>
        <input type="text" placeholder="Adınız" className="w-full p-2 border rounded mb-4" required />
        <input type="email" placeholder="E-posta" className="w-full p-2 border rounded mb-4" required />
        <textarea placeholder="Mesajınız" className="w-full p-2 border rounded mb-4" required />
        <button type="submit" className="w-full py-2 bg-spotifyGreen text-white rounded-xl font-bold">Gönder</button>
      </form>
    </div>
  )
}
