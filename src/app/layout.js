import { League_Spartan } from 'next/font/google'
import 'bootstrap/dist/css/bootstrap.css'
import "../app/assets/scss/style.scss"
import "../app/assets/css/materialdesignicons.min.css"

const league = League_Spartan({
  subsets: ['latin'],
  weight: ['100','200','300','400','500','600','700','800','900'],
  variable: '--font-league',
 })

export const metadata = {
  title: 'Pechin Group ICT | Wichita Real Estate Agents',
  description: 'Wichita real estate agents helping buyers, sellers, and investors across Sedgwick County.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={league.variable}>{children}</body>
    </html>
  )
}
