// ============================================================
// TIPOS GLOBALES — Aquatime Dashboard
// ============================================================

// --- Roles de usuario ---
export type UserRole = "owner" | "admin" | "operator";

// --- Ubicaciones ---
export type LocationId = "puerto-deportivo" | "puente-romano";

export interface Location {
    id: LocationId;
    name: string;
    is_active: boolean;
    summer_open: string;   // "11:00"
    summer_close: string;  // "19:30"
    winter_open: string;   // "11:00"
    winter_close: string;  // "17:00"
    winter_active: boolean; // Puente Romano cierra en invierno
}

// --- Temporadas ---
export type SeasonType = "verano" | "invierno";

export interface Season {
    id: string;
    name: string;
    type: SeasonType;
    start_date: string; // ISO date
    end_date: string;   // ISO date
    location_id: LocationId | null; // null = aplica a todas
}

// --- Embarcaciones ---
export type BoatStatus = "operativa" | "mantenimiento" | "fuera_de_servicio";

export interface Boat {
    id: string;
    name: string;
    plate: string;
    capacity: number;
    location_id: LocationId;
    status: BoatStatus;
    photo_url?: string;
    notes?: string;
    created_at: string;
}

// --- Actividades ---
export type ActivityType = "motor" | "eco" | "electrico" | "embarcacion";

export interface Activity {
    id: string;
    name: string;
    type: ActivityType;
    location_id: LocationId;
    max_capacity: number;
    price_per_person: number;  // en €
    price_per_group?: number;  // en € (opcional)
    duration_minutes: number;
    instructor?: string;
    is_active: boolean;
    created_at: string;
}

// --- Reservas ---
export type BookingStatus =
    | "pendiente"
    | "confirmada"
    | "en_curso"
    | "completada"
    | "cancelada";

export type BookingSource = "manual" | "api" | "n8n" | "whatsapp" | "vapi";

export type PaymentStatus = "pendiente" | "pagado" | "reembolsado";

export interface Booking {
    id: string;
    client_id: string;
    client?: Client;
    activity_id?: string;
    activity?: Activity;
    boat_id?: string;
    boat?: Boat;
    location_id: LocationId;
    date: string;         // ISO date
    start_time: string;   // "HH:mm"
    end_time: string;     // "HH:mm"
    status: BookingStatus;
    source: BookingSource;
    total_price: number;  // en €
    payment_status: PaymentStatus;
    num_persons: number;
    notes?: string;
    internal_notes?: string;
    created_by: string;
    created_at: string;
    updated_at: string;
}

// --- Clientes ---
export interface Client {
    id: string;
    full_name: string;
    phone?: string;
    email?: string;
    notes?: string;
    created_at: string;
}

// --- Bloqueos de horario ---
export interface TimeBlock {
    id: string;
    location_id: LocationId;
    activity_id?: string;
    boat_id?: string;
    date: string;
    start_time: string;
    end_time: string;
    reason: string;
    created_by: string;
    created_at: string;
}

// --- Usuarios del dashboard ---
export interface DashboardUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar_url?: string;
    created_at: string;
}

// --- Log de API ---
export interface ApiLog {
    id: string;
    endpoint: string;
    method: "GET" | "POST" | "PATCH" | "DELETE";
    source: string;
    payload?: Record<string, unknown>;
    response_code: number;
    timestamp: string;
}

// --- Respuesta estándar API Bridge ---
export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    timestamp: string;
}
