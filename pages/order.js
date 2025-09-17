import { useState } from 'react'

export default function Order() {
  const [payment, setPayment] = useState('crypto')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData.entries())

    await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })

    alert('Siparişiniz alındı, e-posta ile bilgilendirileceksiniz ✅')
  }

  return (
    <div className="min-h-screen bg-spotifyBlack text-spotifyWhite flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="bg-white text-black p-6 rounded-2xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Sipariş Ver</h1>

        <label className="block mb-2">Paket Seçiniz</label>
        <select name="package" className="w-full p-2 border rounded mb-4" required>
          <option value="3K">3K Streams - $30</option>
          <option value="5K">5K Streams - $50</option>
          <option value="10K">10K Streams - $90</option>
        </select>

        <label className="block mb-2">Adınız</label>
        <input type="text" name="name" className="w-full p-2 border rounded mb-4" required />

        <label className="block mb-2">Email</label>
        <input type="email" name="email" className="w-full p-2 border rounded mb-4" required />

        <label className="block mb-2">Spotify Profil Linki</label>
        <input type="text" name="spotify" className="w-full p-2 border rounded mb-4" required />

        <label className="block mb-2">Ödeme Yöntemi</label>
        <select name="payment" value={payment} onChange={(e) => setPayment(e.target.value)} className="w-full p-2 border rounded mb-4">
          <option value="crypto">Kripto (USDT)</option>
          <option value="paypal">PayPal</option>
          <option value="wise">Wise</option>
        </select>

        <button type="submit" className="w-full py-2 bg-spotifyGreen text-white rounded-xl font-bold">Siparişi Gönder</button>
      </form>
    </div>
  )
}
