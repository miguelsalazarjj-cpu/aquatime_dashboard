import DashboardLayout from "@/components/layout/DashboardLayout";

interface PlaceholderPageProps {
    title: string;
    icon: string;
}

export default function PlaceholderPage({ title, icon }: PlaceholderPageProps) {
    return (
        <DashboardLayout>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: 'var(--border-radius-lg)',
                border: '1px dashed rgba(255, 255, 255, 0.1)',
                height: '400px'
            }}>
                <span style={{ fontSize: '64px', marginBottom: '20px' }}>{icon}</span>
                <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '10px' }}>{title}</h2>
                <p className="text-dim">Módulo en desarrollo para la siguiente fase.</p>
            </div>
        </DashboardLayout>
    );
}
