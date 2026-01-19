import DoctorCard from '@/components/DoctorCard'

export const metadata = {
    title: 'Tim Dokter | Klinik Premium',
    description: 'Berkenalan dengan tim dokter spesialis kami yang berpengalaman.',
}

export default async function DoctorsPage() {
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Demo delay
    return (
        <div className="page-padding animate-enter">
            <div className="section-bg" style={{ padding: '4rem 0', marginBottom: '4rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="section-title">Tim Dokter Kami</h1>
                    <p className="section-subtitle">Profesional medis berdedikasi tinggi untuk kesehatan Anda.</p>
                </div>
            </div>

            <div className="container">
                <div className="grid-3">
                    <DoctorCard
                        name="dr. Sarah Wijaya, Sp.KK"
                        specialty="Spesialis Kulit & Kecantikan"
                        schedule="Senin - Jumat | 10:00 - 17:00"
                    />
                    <DoctorCard
                        name="drg. Budi Santoso, Sp.Ort"
                        specialty="Spesialis Ortodonti"
                        schedule="Selasa - Sabtu | 09:00 - 16:00"
                    />
                    <DoctorCard
                        name="dr. Amanda Putri"
                        specialty="Dokter Umum & Estetika"
                        schedule="Setiap Hari | 08:00 - 20:00"
                    />
                    <DoctorCard
                        name="dr. Hendra Gunawan, Sp.PD"
                        specialty="Spesialis Penyakit Dalam"
                        schedule="Senin, Rabu, Jumat | 16:00 - 20:00"
                    />
                    <DoctorCard
                        name="drg. Lina Marlina"
                        specialty="Dokter Gigi Umum"
                        schedule="Senin - Sabtu | 10:00 - 18:00"
                    />
                    <DoctorCard
                        name="dr. Maya Indah"
                        specialty="Konsultan Nutrisi"
                        schedule="Selasa & Kamis | 09:00 - 14:00"
                    />
                </div>
            </div>
        </div>
    )
}
