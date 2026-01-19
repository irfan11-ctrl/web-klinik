import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export const metadata = {
    title: 'Hubungi Kami | Klinik Premium',
    description: 'Lokasi dan kontak klinik kami.',
}

export default function ContactPage() {
    return (
        <div className="page-padding animate-enter">
            <div className="section-bg" style={{ padding: '4rem 0', marginBottom: '4rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="section-title">Hubungi Kami</h1>
                    <p className="section-subtitle">Kami siap membantu menjawab pertanyaan Anda seputar layanan kami.</p>
                </div>
            </div>

            <div className="container">
                <div className="grid-3" style={{ gridTemplateColumns: '1fr 1.5fr', alignItems: 'start' }}>

                    {/* Contact Info */}
                    <div style={{ background: 'var(--primary)', color: 'white', padding: '2.5rem', borderRadius: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', fontFamily: 'var(--font-outfit)' }}>Informasi Kontak</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <MapPin size={24} style={{ opacity: 0.8 }} />
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Alamat</h4>
                                    <p style={{ lineHeight: 1.6, opacity: 0.9 }}>Jl. Kesehatan Premium No. 123<br />Jakarta Selatan, 12345<br />Indonesia</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <Phone size={24} style={{ opacity: 0.8 }} />
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Telepon</h4>
                                    <p style={{ lineHeight: 1.6, opacity: 0.9 }}>+62 812 3456 7890<br />(021) 7654321</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <Mail size={24} style={{ opacity: 0.8 }} />
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Email</h4>
                                    <p style={{ lineHeight: 1.6, opacity: 0.9 }}>info@klinikpremium.id<br />appointment@klinikpremium.id</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <Clock size={24} style={{ opacity: 0.8 }} />
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Jam Operasional</h4>
                                    <p style={{ lineHeight: 1.6, opacity: 0.9 }}>Senin - Sabtu: 08:00 - 20:00<br />Minggu: 10:00 - 15:00</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form & Map */}
                    <div className="space-y-8">
                        <div style={{ height: '300px', background: '#e2e8f0', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                            {/* Embed Map Placeholder */}
                            Google Map Embed Here
                        </div>

                        <form style={{ padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Kirim Pesan</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <input type="text" placeholder="Nama Anda" className="input-field" style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ccc', width: '100%' }} />
                                <input type="email" placeholder="Email Anda" className="input-field" style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ccc', width: '100%' }} />
                            </div>
                            <textarea placeholder="Pesan Anda" rows={4} style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ccc', width: '100%', marginBottom: '1rem' }}></textarea>
                            <button className="btn btn-primary" style={{ width: '100%' }}>Kirim Pesan</button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    )
}
