export const metadata = {
    title: 'Tentang Kami | Klinik Premium',
    description: 'Profil, visi, dan misi Klinik Premium.',
}

export default function AboutPage() {
    return (
        <div className="page-padding animate-enter">
            <div className="section-bg" style={{ padding: '4rem 0', marginBottom: '4rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="section-title">Tentang Klinik Premium</h1>
                    <p className="section-subtitle">Dedikasi kami untuk memberikan layanan kesehatan terbaik dengan standar internasional.</p>
                </div>
            </div>

            <div className="container">
                {/* Story Section */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center', marginBottom: '6rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontFamily: 'var(--font-outfit)' }}>Sejarah Kami</h2>
                        <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                            Didirikan pada tahun 2010, Klinik Premium bermula dari sebuah visi sederhana: menghadirkan pelayanan kesehatan yang tidak hanya mengobati, tetapi juga merawat dengan hati.
                        </p>
                        <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                            Selama lebih dari satu dekade, kami telah berkembang menjadi pusat kesehatan terpadu yang melayani ribuan pasien setiap tahunnya, didukung oleh teknologi medis terkini dan tim dokter spesialis terbaik di bidangnya.
                        </p>
                    </div>
                    <div style={{ height: '400px', background: '#e2e8f0', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {/* Image Placeholder */}
                        Foto Gedung Klinik
                    </div>
                </div>

                {/* Visi Misi */}
                <div className="grid-3" style={{ marginBottom: '6rem' }}>
                    <div style={{ background: 'var(--primary)', color: 'white', padding: '3rem', borderRadius: '1.5rem', gridColumn: 'span 1' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)' }}>Visi</h3>
                        <p style={{ lineHeight: 1.6, opacity: 0.9 }}>
                            Menjadi pusat pelayanan kesehatan dan estetika terdepan yang terpercaya, modern, dan berorientasi pada kepuasan pasien di Indonesia.
                        </p>
                    </div>
                    <div style={{ background: '#f8fafc', padding: '3rem', borderRadius: '1.5rem', gridColumn: 'span 2', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-outfit)', color: 'var(--primary)' }}>Misi</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)' }}>
                            <li style={{ display: 'flex', gap: '1rem' }}>
                                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>01.</span>
                                Menyediakan layanan medis berkualitas tinggi dengan teknologi mutakhir.
                            </li>
                            <li style={{ display: 'flex', gap: '1rem' }}>
                                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>02.</span>
                                Membangun tim medis yang profesional, kompeten, dan berempati.
                            </li>
                            <li style={{ display: 'flex', gap: '1rem' }}>
                                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>03.</span>
                                Menciptakan lingkungan klinik yang nyaman, aman, dan higienis.
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    )
}
