import styles from './DoctorCard.module.css'

interface DoctorCardProps {
    name: string
    specialty: string
    schedule: string
}

export default function DoctorCard({ name, specialty, schedule }: DoctorCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                {/* In a real scenario, use next/image here */}
                <div className={styles.placeholderImg}>
                    {/* Placeholder for no image */}
                    👨‍⚕️
                </div>
            </div>
            <div className={styles.content}>
                <h3 className={styles.name}>{name}</h3>
                <span className={styles.specialty}>{specialty}</span>
                <div className={styles.schedule}>
                    Jadwal: {schedule}
                </div>
            </div>
        </div>
    )
}
