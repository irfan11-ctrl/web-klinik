export const metadata = {
    title: 'Reservasi | Klinik Premium',
    description: 'Buat janji temu dengan dokter kami secara online.',
}

export default function BookingPage() {
    return (
        <div className="page-padding animate-enter">
            <div className="section-bg" style={{ padding: '4rem 0', marginBottom: '4rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="section-title">Buat Janji Temu</h1>
                    <p className="section-subtitle">Isi formulir di bawah ini untuk menjadwalkan kunjungan Anda.</p>
                </div>
            </div>

            <div className="container">
                <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', padding: '2.5rem', borderRadius: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)', border: '1px solid #f1f5f9' }}>
                    <form className="space-y-6">
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label htmlFor="name" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>Nama Lengkap</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="input-field"
                                placeholder="Masukkan nama lengkap Anda"
                                required
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #d1d5db', outline: 'none', transition: 'border-color 0.2s' }}
                            />
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label htmlFor="phone" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>Nomor WhatsApp</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="0812..."
                                required
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #d1d5db', outline: 'none' }}
                            />
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label htmlFor="service" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>Layanan yang Dituju</label>
                            <select
                                id="service"
                                name="service"
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #d1d5db', outline: 'none' }}
                            >
                                <option value="">Pilih Layanan</option>
                                <option value="kecantikan">Klinik Kecantikan</option>
                                <option value="gigi">Klinik Gigi</option>
                                <option value="umum">Poli Umum</option>
                                <option value="konsultasi">Konsultasi</option>
                            </select>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label htmlFor="date" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>Tanggal Kunjungan</label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                required
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #d1d5db', outline: 'none' }}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            Kirim Permintaan Reservasi
                        </button>

                        <p style={{ fontSize: '0.875rem', color: '#6b7280', textAlign: 'center', marginTop: '1rem' }}>
                            Admin kami akan menghubungi Anda via WhatsApp untuk konfirmasi jadwal.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}
