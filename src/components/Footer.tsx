import Link from 'next/link'
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <h3>Klinik Premium</h3>
                        <p className={styles.description}>
                            Klinik kesehatan dan kecantikan terpercaya dengan standar pelayanan internasional dan teknologi terkini.
                        </p>
                    </div>

                    <div>
                        <h4 className={styles.title}>Menu</h4>
                        <div className={styles.links}>
                            <Link href="/" className={styles.link}>Beranda</Link>
                            <Link href="/layanan" className={styles.link}>Layanan</Link>
                            <Link href="/dokter" className={styles.link}>Dokter</Link>
                            <Link href="/booking" className={styles.link}>Reservasi</Link>
                        </div>
                    </div>

                    <div>
                        <h4 className={styles.title}>Layanan</h4>
                        <div className={styles.links}>
                            <Link href="/layanan/kulit" className={styles.link}>Kesehatan Kulit</Link>
                            <Link href="/layanan/gigi" className={styles.link}>Perawatan Gigi</Link>
                            <Link href="/layanan/estetika" className={styles.link}>Estetika Medis</Link>
                            <Link href="/layanan/umum" className={styles.link}>Poli Umum</Link>
                        </div>
                    </div>

                    <div>
                        <h4 className={styles.title}>Hubungi Kami</h4>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactItem}>
                                <MapPin size={20} className="shrink-0" />
                                <span>Jl. Kesehatan Premium No. 123, Jakarta Selatan, Indonesia</span>
                            </div>
                            <div className={styles.contactItem}>
                                <Phone size={20} className="shrink-0" />
                                <span>+62 812 3456 7890</span>
                            </div>
                            <div className={styles.contactItem}>
                                <Mail size={20} className="shrink-0" />
                                <span>info@klinikpremium.id</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.copyright}>
                    &copy; {new Date().getFullYear()} Klinik Premium. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
