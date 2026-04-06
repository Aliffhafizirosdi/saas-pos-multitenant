import Link from 'next/link'
import { Store, ShoppingCart, BarChart3, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 w-full p-4 px-8 flex justify-between items-center">
        <div className="flex items-center gap-2 text-primary font-bold text-xl">
          <Store className="w-6 h-6" />
          <span>TenantPOS</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-slate-600 font-medium hover:text-slate-900">Login</button>
          <button className="btn-primary">Buka Kedai Percuma</button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="inline-block bg-indigo-100 text-primary font-bold px-4 py-1 rounded-full text-sm mb-6 animate-bounce">
          #1 FYP SaaS Platform
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
          Sistem POS & Inventori<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
            Untuk Semua Peniaga
          </span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Urus kedai anda, semak inventori, dan lihat graf jualan secara langsung. Semua data anda diasingkan secara selamat (Multi-tenant) untuk setiap kedai.
        </p>
        
        <div className="flex justify-center gap-4">
          <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 hover:shadow-lg transition-all transform hover:-translate-y-1">
            Daftar Tenant Baru
          </button>
          <button className="bg-white text-slate-700 px-8 py-4 rounded-xl font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all">
            Lihat Demo POS
          </button>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 text-left">
          <div className="card hover:border-primary transition-colors">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Multi-Tenant 100%</h3>
            <p className="text-slate-600">Satu sistem, ribuan kedai. Data inventori Peniaga A tidak akan bercampur dengan Peniaga B.</p>
          </div>
          
          <div className="card hover:border-primary transition-colors">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
              <ShoppingCart className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Sistem POS Laju</h3>
            <p className="text-slate-600">Antaramuka mesin cash register moden. Imbas atau klik produk untuk buat jualan dengan pantas.</p>
          </div>
          
          <div className="card hover:border-primary transition-colors">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Graf & Analitik</h3>
            <p className="text-slate-600">Pantau jualan harian anda menggunakan graf yang interaktif. Semak produk apa paling laku.</p>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="mt-20 border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
        <p>Built with Next.js 14 App Router, Prisma ORM, and Tailwind CSS.</p>
      </footer>
    </div>
  )
}
