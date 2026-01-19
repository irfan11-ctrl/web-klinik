export const metadata = {
    title: 'Admin Panel | Klinik Premium',
}

export default function AdminPage() {
    return (
        <div className="page-padding animate-enter" style={{ minHeight: '100vh', background: '#f1f5f9' }}>
            <div className="container" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e293b' }}>Dashboard Admin</h1>
                    <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Logout</button>
                </div>

                <div className="grid-3" style={{ marginBottom: '2rem' }}>
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>Total Pasien Hari Ini</h3>
                        <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>24</p>
                    </div>
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>Janji Temu Menunggu</h3>
                        <p style={{ fontSize: '2rem', fontWeight: 700, color: '#eab308' }}>5</p>
                    </div>
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>Total Dokter Aktif</h3>
                        <p style={{ fontSize: '2rem', fontWeight: 700, color: '#0ea5e9' }}>18</p>
                    </div>
                </div>

                <div style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Jadwal Terbaru</h3>
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ background: '#f8fafc' }}>
                            <tr>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: '#64748b' }}>Pasien</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: '#64748b' }}>Layanan</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: '#64748b' }}>Dokter</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: '#64748b' }}>Waktu</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: '#64748b' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { name: "Budi Santoso", service: "Scaling Gigi", doctor: "drg. Lina", time: "09:00", status: "Selesai" },
                                { name: "Siti Aminah", service: "Facial Glow", doctor: "dr. Sarah", time: "10:30", status: "Dalam Proses" },
                                { name: "Andi Wijaya", service: "Konsultasi Umum", doctor: "dr. Hendra", time: "11:00", status: "Menunggu" },
                                { name: "Rina Kusuma", service: "Behel Control", doctor: "drg. Budi", time: "13:00", status: "Terjadwal" },
                            ].map((row, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                    <td style={{ padding: '1rem' }}>{row.name}</td>
                                    <td style={{ padding: '1rem' }}>{row.service}</td>
                                    <td style={{ padding: '1rem' }}>{row.doctor}</td>
                                    <td style={{ padding: '1rem' }}>{row.time}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '99px',
                                            fontSize: '0.75rem',
                                            fontWeight: 600,
                                            background: row.status === 'Selesai' ? '#dcfce7' : row.status === 'Dalam Proses' ? '#dbeafe' : '#fef9c3',
                                            color: row.status === 'Selesai' ? '#166534' : row.status === 'Dalam Proses' ? '#1e40af' : '#854d0e'
                                        }}>
                                            {row.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
