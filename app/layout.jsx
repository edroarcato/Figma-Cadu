import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = {
  title: 'FreeTech',
  description: 'Plataforma para conectar freelancers, empresas e pessoas físicas'
}

export default function RootLayout({ children }){
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main className="container" style={{paddingTop:20}}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
