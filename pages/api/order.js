import nodemailer from 'nodemailer'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { name, email, spotify, package: pkg, payment } = req.body

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: 'Yeni Sipariş',
    text: `Sipariş Detayları:\nAd: ${name}\nEmail: ${email}\nSpotify: ${spotify}\nPaket: ${pkg}\nÖdeme: ${payment}`
  })

  res.status(200).json({ message: 'Mail gönderildi ✅' })
}
