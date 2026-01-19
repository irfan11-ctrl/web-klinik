'use client'

import { ArrowLeft } from 'lucide-react'

export default function BackButton() {
    return (
        <button
            onClick={() => window.history.back()}
            className="btn btn-outline"
            style={{ cursor: 'pointer' }}
        >
            <ArrowLeft size={18} style={{ marginRight: '8px' }} />
            Kembali
        </button>
    )
}
