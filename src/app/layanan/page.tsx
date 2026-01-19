import { Sparkles, Smile, Stethoscope, Activity, Heart, Eye } from 'lucide-react'
import ServiceCard from '@/components/ServiceCard'

export const metadata = {
    title: 'Layanan Kami | Klinik Premium',
    description: 'Daftar lengkap layanan kesehatan dan kecantikan kami.',
}

export default async function ServicesPage() {
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Demo delay
    return (
        <div className="page-padding animate-enter"> {/* PT to account for fixed header */}
            <div className="section-bg" style={{ padding: '4rem 0', marginBottom: '4rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="section-title">Layanan Kami</h1>
                    <p className="section-subtitle">Solusi kesehatan dan estetika komprehensif untuk Anda.</p>
                </div>
            </div>

            <div className="container">
                <div className="grid-3">
                    <ServiceCard
                        icon={Sparkles}
                        title="Klinik Kecantikan"
                        description="Perawatan wajah premium dengan teknologi laser terkini, botox, filler, dan facial untuk kulit bercahaya dan awet muda."
                        href="/layanan/kecantikan"
                    />
                    <ServiceCard
                        icon={Smile}
                        title="Klinik Gigi"
                        description="Layanan gigi komprehensif mulai dari pembersihan karang gigi, bleaching, veneer, hingga pemasangan kawat gigi dan implan."
                        href="/layanan/gigi"
                    />
                    <ServiceCard
                        icon={Stethoscope}
                        title="Poli Umum"
                        description="Pemeriksaan kesehatan rutin, konsultasi dokter umum, vaksinasi, dan penanganan penyakit ringan hingga sedang."
                        href="/layanan/umum"
                    />
                    <ServiceCard
                        icon={Activity}
                        title="Medical Check Up"
                        description="Paket pemeriksaan kesehatan menyeluruh untuk mendeteksi dini masalah kesehatan dan menjaga kebugaran tubuh."
                        href="/layanan/mcu"
                    />
                    <ServiceCard
                        icon={Heart}
                        title="Kesehatan Jantung"
                        description="Pemeriksaan jantung dasar (EKG) dan konsultasi pencegahan penyakit kardiovaskular."
                        href="/layanan/jantung"
                    />
                    <ServiceCard
                        icon={Eye}
                        title="Klinik Mata"
                        description="Pemeriksaan mata dasar, konsultasi gangguan penglihatan, dan resep kacamata."
                        href="/layanan/mata"
                    />
                </div>
            </div>
        </div>
    )
}
