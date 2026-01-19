import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
    title: 'Edukasi & Artikel | Klinik Premium',
    description: 'Artikel kesehatan dan tips kecantikan terbaru.',
}

export default function EducationPage() {
    const articles = [
        {
            id: 1,
            title: "5 Tips Menjaga Kesehatan Kulit di Iklim Tropis",
            category: "Kecantikan",
            date: "12 Jan 2026",
            excerpt: "Cara merawat kulit agar tetap glowing dan sehat meskipun terpapar sinar matahari setiap hari."
        },
        {
            id: 2,
            title: "Pentingnya Scaling Gigi Setiap 6 Bulan Sekali",
            category: "Gigi",
            date: "10 Jan 2026",
            excerpt: "Mencegah penyakit gusi dan bau mulut dengan perawatan rutin pembersihan karang gigi."
        },
        {
            id: 3,
            title: "Mengenal Perawatan Anti-Aging Modern",
            category: "Estetika",
            date: "05 Jan 2026",
            excerpt: "Teknologi terbaru untuk melawan tanda penuaan dini tanpa operasi bedah."
        },
        {
            id: 4,
            title: "Vaksinasi Dewasa yang Perlu Anda Ketahui",
            category: "Umum",
            date: "02 Jan 2026",
            excerpt: "Bukan hanya anak-anak, orang dewasa juga membutuhkan perlindungan ekstra melalui vaksin."
        },
        {
            id: 5,
            title: "Cara Mencegah Gigi Berlubang pada Anak",
            category: "Gigi",
            date: "28 Des 2025",
            excerpt: "Panduan orang tua dalam merawat kesehatan mulut si kecil sejak dini."
        },
        {
            id: 6,
            title: "Manfaat Infus Vitamin untuk Daya Tahan Tubuh",
            category: "Kesehatan",
            date: "20 Des 2025",
            excerpt: "Boost sistem imun Anda dengan terapi vitamin IV yang efektif dan cepat."
        }
    ]

    return (
        <div className="page-padding animate-enter">
            <div className="section-bg" style={{ padding: '4rem 0', marginBottom: '4rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="section-title">Edukasi & Artikel</h1>
                    <p className="section-subtitle">Informasi kesehatan terpercaya dari para ahli kami.</p>
                </div>
            </div>

            <div className="container">
                <div className="grid-3">
                    {articles.map((article) => (
                        <article key={article.id} style={{ border: '1px solid #eee', borderRadius: '1rem', overflow: 'hidden', transition: 'transform 0.2s', background: 'white' }}>
                            <div style={{ height: '200px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                                {/* Image Placeholder */}
                                Gambar Artikel
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: 600 }}>
                                    <span>{article.category}</span>
                                    <span style={{ color: '#94a3b8' }}>{article.date}</span>
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', lineHeight: 1.4, fontFamily: 'var(--font-outfit)' }}>{article.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>{article.excerpt}</p>
                                <Link href={`#`} style={{ color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                    Baca Selengkapnya <ArrowRight size={16} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}
