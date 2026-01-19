import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import DoctorCard from '@/components/DoctorCard'
import { Sparkles, Smile, Stethoscope } from 'lucide-react'

export default async function Home() {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // Demo delay
  return (
    <div className="animate-enter">
      <Hero />

      {/* Services Highlight Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Layanan Unggulan</h2>
          <p className="section-subtitle">
            Solusi komprehensif untuk kesehatan dan kecantikan Anda,
            ditangani langsung oleh dokter spesialis berpengalaman.
          </p>

          <div className="grid-3">
            <ServiceCard
              icon={Sparkles}
              title="Klinik Kecantikan"
              description="Perawatan wajah premium dengan teknologi laser terkini, botox, dan facial untuk kulit bercahaya."
              href="/layanan/kecantikan"
            />
            <ServiceCard
              icon={Smile}
              title="Klinik Gigi"
              description="Layanan gigi komprehensif mulai dari pembersihan karang gigi, bleaching, hingga pemasangan kawat gigi."
              href="/layanan/gigi"
            />
            <ServiceCard
              icon={Stethoscope}
              title="Poli Umum"
              description="Konsultasi kesehatan umum santai dan nyaman dengan dokter berpengalaman untuk seluruh keluarga."
              href="/layanan/umum"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-bg">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title">Mengapa Memilih Kami?</h2>
            <p className="section-subtitle">Standar tertinggi dalam pelayanan kesehatan.</p>
          </div>

          <div className="grid-3">
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ width: 60, height: 60, background: 'var(--accent)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <Sparkles size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)' }}>Teknologi Modern</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Menggunakan peralatan medis berstandar internasional terkini.</p>
            </div>

            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ width: 60, height: 60, background: 'var(--accent)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <Stethoscope size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)' }}>Dokter Spesialis</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Tim dokter berpengalaman dan tersertifikasi di bidangnya.</p>
            </div>

            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ width: 60, height: 60, background: 'var(--accent)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <Smile size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)' }}>Pelayanan Prima</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Kenyamanan dan kepuasan pasien adalah prioritas utama kami.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Doctors */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title">Tim Dokter Kami</h2>
            <p className="section-subtitle">Tangani kesehatan Anda bersama para ahli terbaik.</p>
          </div>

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
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-bg">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title">Apa Kata Pasien Kami?</h2>
            <p className="section-subtitle">Pengalaman nyata dari mereka yang telah mempercayakan kesehatannya pada kami.</p>
          </div>

          <div className="grid-3">
            {[
              { name: "Ratna Sari", role: "Ibu Rumah Tangga", text: "Pelayanan sangat ramah dan tempatnya super bersih. Perawatan wajah di sini bikin nagih!" },
              { name: "Dedi Setiawan", role: "Wiraswasta", text: "Dokter giginya sangat profesional. Scaling tidak sakit sama sekali. Sangat recommended." },
              { name: "Clarissa", role: "Mahasiswi", text: "Suka banget sama interior kliniknya yang aesthetic. Bikin betah nunggu antrian. Hasil treatment juga oke." }
            ].map((t, i) => (
              <div key={i} style={{ background: 'white', padding: '2rem', borderRadius: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <div style={{ color: '#fbbf24', fontSize: '1.25rem', marginBottom: '1rem' }}>★★★★★</div>
                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#e2e8f0' }}></div>
                  <div>
                    <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--primary)', color: 'white', textAlign: 'center', padding: '80px 0' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-outfit)', fontSize: '2.5rem', marginBottom: '1.5rem' }}>Siap Untuk Tampil Lebih Percaya Diri?</h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            Konsultasikan kebutuhan Anda sekarang dan dapatkan penawaran spesial untuk kunjungan pertama.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="/booking" className="btn" style={{ background: 'white', color: 'var(--primary)' }}>Buat Janji Temu</a>
            <a href="https://wa.me/6281234567890" className="btn" style={{ background: 'transparent', border: '1px solid white', color: 'white' }}>Chat WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  )
}
