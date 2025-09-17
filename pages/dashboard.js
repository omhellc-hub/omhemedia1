export default function Dashboard() {
  const orders = [
    { id: 1, package: "5K Streams", status: "Tamamlandı" },
    { id: 2, package: "10K Streams", status: "Beklemede" }
  ]

  return (
    <div className="min-h-screen bg-spotifyBlack text-spotifyWhite p-6">
      <h1 className="text-2xl font-bold mb-4">Sipariş Geçmişi</h1>
      <ul className="space-y-2">
        {orders.map(order => (
          <li key={order.id} className="bg-white text-black p-4 rounded-xl">
            {order.package} - {order.status}
          </li>
        ))}
      </ul>
    </div>
  )
}
