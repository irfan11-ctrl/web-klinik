import Link from 'next/link'
import { Sparkles, Calendar, Phone } from 'lucide-react'
import styles from './Hero.module.css'

export default function Hero() {
    return (
        <section className={styles.hero}>
            {/* Background Elements */}
            <div className={`${styles.blob} ${styles.blob1}`} />
            <div className={`${styles.blob} ${styles.blob2}`} />

            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div className={styles.heroContent}>
                    <div className={styles.badge}>
                        <Sparkles size={16} />
                        <span>Klinik Kesehatan & Kecantikan Terbaik</span>
                    </div>

                    <h1 className={styles.title}>
                        Kecantikan Anda,<br />
                        <span className={styles.titleHighlight}>Prioritas Kami</span>
                    </h1>

                    <p className={styles.description}>
                        Rasakan perawatan medis dan estetika kelas dunia dengan teknologi modern dan dokter terpercaya. Solusi lengkap untuk kesehatan dan kecantikan Anda.
                    </p>

                    <div className={styles.buttons}>
                        <Link href="/booking" className="btn btn-primary">
                            <Calendar size={18} style={{ marginRight: '8px' }} />
                            Buat Janji Temu
                        </Link>
                        <Link href="/kontak" className="btn btn-outline">
                            <Phone size={18} style={{ marginRight: '8px' }} />
                            Konsultasi Gratis
                        </Link>
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <h4>10+</h4>
                            <p>Tahun Pengalaman</p>
                        </div>
                        <div className={styles.statItem}>
                            <h4>15k+</h4>
                            <p>Pasien Puas</p>
                        </div>
                        <div className={styles.statItem}>
                            <h4>20+</h4>
                            <p>Dokter Spesialis</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
