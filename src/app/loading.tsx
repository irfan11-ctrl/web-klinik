export default function Loading() {
    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'white',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem'
        }}>
            <div style={{ position: 'relative', width: '120px', height: '120px' }}>
                {/* Rotating Light Effect Background */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'conic-gradient(from 0deg, transparent 0%, var(--secondary) 100%)',
                    borderRadius: '50%',
                    animation: 'rotate 1.5s linear infinite',
                    maskImage: 'radial-gradient(transparent 55%, black 56%)',
                    WebkitMaskImage: 'radial-gradient(transparent 55%, black 56%)',
                    opacity: 0.8
                }}></div>

                {/* Stethoscope Icon Central */}
                <div style={{
                    position: 'absolute',
                    inset: '10px',
                    background: 'white',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                }}>
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
                        <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
                        <circle cx="20" cy="10" r="2" />
                    </svg>
                </div>
            </div>

            <p style={{
                fontFamily: 'var(--font-outfit)',
                color: 'var(--primary)',
                fontWeight: 600,
                letterSpacing: '0.05em',
                animation: 'pulse-glow 2s infinite ease-in-out'
            }}>
                MEMUAT...
            </p>
        </div>
    )
}
