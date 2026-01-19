import Link from 'next/link'
import { Home } from 'lucide-react'
import BackButton from '@/components/BackButton'

export const metadata = {
    title: 'Halaman Tidak Ditemukan',
}

export default function NotFound() {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#F8FAFC',
            textAlign: 'center',
            padding: '2rem'
        }}>
            <div style={{ maxWidth: '500px' }}>
                <h1 style={{
                    fontSize: '8rem',
                    fontWeight: 800,
                    color: 'var(--primary)',
                    lineHeight: 1,
                    marginBottom: '1rem',
                    opacity: 0.2
                }}>404</h1>

                <h2 style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    marginBottom: '1rem',
                    fontFamily: 'var(--font-outfit)'
                }}>Halaman Tidak Ditemukan</h2>

                <p style={{
                    color: 'var(--text-secondary)',
                    marginBottom: '2rem',
                    lineHeight: 1.6
                }}>
                    Maaf, halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau tidak tersedia saat ini.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link href="/" className="btn btn-primary">
                        <Home size={18} style={{ marginRight: '8px' }} />
                        Ke Beranda
                    </Link>
                    <BackButton />
                </div>
            </div>
        </div>
    )
}

