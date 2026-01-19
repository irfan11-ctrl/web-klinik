import Link from 'next/link'
import { ArrowRight, LucideIcon } from 'lucide-react'
import styles from './ServiceCard.module.css'

interface ServiceCardProps {
    icon: LucideIcon
    title: string
    description: string
    href: string
}

export default function ServiceCard({ icon: Icon, title, description, href }: ServiceCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.iconWrapper}>
                <Icon size={32} strokeWidth={1.5} />
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            <Link href={href} className={styles.link}>
                Selengkapnya <ArrowRight size={16} />
            </Link>
        </div>
    )
}
