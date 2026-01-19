export const metadata = {
    title: 'Galeri | Klinik Premium',
    description: 'Dokumentasi fasilitas dan hasil perawatan kami.',
}

export default async function GalleryPage() {
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Demo delay
    return (
        <div className="page-padding animate-enter">
            <div className="section-bg" style={{ padding: '4rem 0', marginBottom: '4rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="section-title">Galeri Klinik</h1>
                    <p className="section-subtitle">Intip suasana klinik dan transformasi pasien kami.</p>
                </div>
            </div>

            <div className="container">

                {/* Facilities */}
                <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Fasilitas Modern</h2>
                <div className="grid-3" style={{ marginBottom: '4rem' }}>
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} style={{ height: '250px', background: '#cbd5e1', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.5rem' }}>
                            Ruang {i}
                        </div>
                    ))}
                </div>

                {/* Before After */}
                <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Hasil Perawatan (Before & After)</h2>
                <div className="grid-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: '1rem', overflow: 'hidden' }}>
                            <div style={{ display: 'flex', height: '200px' }}>
                                <div style={{ flex: 1, background: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', borderRight: '1px solid white' }}>Before</div>
                                <div style={{ flex: 1, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>After</div>
                            </div>
                            <div style={{ padding: '1rem', textAlign: 'center' }}>
                                <h4 style={{ fontWeight: 600 }}>Treatment Case #{i}</h4>
                                <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Perawatan Laser Wajah</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}
