'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Stethoscope } from 'lucide-react'
import styles from './Header.module.css'

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const pathname = usePathname()

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const isActive = (path: string) => pathname === path ? { color: 'var(--primary)', fontWeight: 600 } : {}

    return (
        <header className={`${styles.header} ${scrolled ? 'shadow-sm' : ''}`}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    <Stethoscope size={32} />
                    <span>Klinik Premium</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.navDesktop}>
                    <Link href="/" className={styles.navLink} style={isActive('/')}>Beranda</Link>
                    <Link href="/layanan" className={styles.navLink} style={isActive('/layanan')}>Layanan</Link>
                    <Link href="/dokter" className={styles.navLink} style={isActive('/dokter')}>Dokter</Link>
                    <Link href="/tentang" className={styles.navLink} style={isActive('/tentang')}>Tentang</Link>
                    <Link href="/galeri" className={styles.navLink} style={isActive('/galeri')}>Galeri</Link>
                    <Link href="/booking" className="btn btn-primary">
                        Reservasi Sekarang
                    </Link>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className={styles.mobileToggle}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu */}
                <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}>
                    <Link href="/" className={styles.navLink} onClick={() => setIsOpen(false)} style={isActive('/')}>Beranda</Link>
                    <Link href="/layanan" className={styles.navLink} onClick={() => setIsOpen(false)} style={isActive('/layanan')}>Layanan</Link>
                    <Link href="/dokter" className={styles.navLink} onClick={() => setIsOpen(false)} style={isActive('/dokter')}>Dokter</Link>
                    <Link href="/tentang" className={styles.navLink} onClick={() => setIsOpen(false)} style={isActive('/tentang')}>Tentang</Link>
                    <Link href="/galeri" className={styles.navLink} onClick={() => setIsOpen(false)} style={isActive('/galeri')}>Galeri</Link>
                    <Link href="/edukasi" className={styles.navLink} onClick={() => setIsOpen(false)} style={isActive('/edukasi')}>Edukasi</Link>
                    <Link href="/kontak" className={styles.navLink} onClick={() => setIsOpen(false)} style={isActive('/kontak')}>Kontak</Link>
                    <Link href="/booking" className="btn btn-primary" onClick={() => setIsOpen(false)}>
                        Reservasi Sekarang
                    </Link>
                </div>
            </div>
        </header>
    )
}
