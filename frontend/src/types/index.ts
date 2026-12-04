export type CowStatus = 'ACTIVE' | 'DRY' | 'SICK' | 'INACTIVE'

export interface Cow {
  id: number
  cow_code: string
  display_name: string
  breed: string
  joined_on: string
  status: CowStatus
  notes?: string
  last_yield?: number
  weekly_avg_litres?: number
  days_in_lactation?: number
}

export type MilkingSession = 'MORNING' | 'EVENING'

export interface MilkRecord {
  id: number
  cow_id: number
  cow_code: string
  cow_name: string
  production_date: string
  session: MilkingSession
  quantity_litres: number
  notes?: string
  entered_by?: string
  created_at?: string
}

export interface Buyer {
  id: number
  name: string
  contact_person: string
  phone: string
  email: string
  address: string
  is_active: boolean
  total_supplied_litres?: number
  total_billed_amount?: number
}

export interface MilkRate {
  id: number
  rate_per_litre: number
  effective_from: string
  effective_to?: string | null
  notes?: string
}

export interface SupplyRecord {
  id: number
  buyer_id: number
  buyer_name: string
  supply_date: string
  session: 'MORNING' | 'EVENING' | 'FULL_DAY'
  quantity_litres: number
  rate_per_litre_applied: number
  total_amount: number
  notes?: string
}

export interface Payment {
  id: number
  buyer_id: number
  buyer_name?: string
  payment_date: string
  amount: number
  method: 'CASH' | 'UPI' | 'BANK_TRANSFER' | 'CHEQUE'
  reference_no: string
  notes?: string
}

export interface User {
  id: number
  username: string
  email: string
  role: 'ADMIN' | 'RECORDER' | 'VIEWER'
  first_name: string
  last_name: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface DashboardAnalytics {
  as_of_date: string
  production: {
    today_morning_litres: string
    today_evening_litres: string
    today_total_litres: string
    yesterday_total_litres: string
    week_total_litres: string
    month_total_litres: string
  }
  herd: {
    total_cows: number
    producing_cows: number
    dry_cows: number
    sick_cows: number
  }
  finance: {
    total_billed: string
    total_paid: string
    outstanding_balance: string
  }
  top_cow: {
    cow_code: string
    display_name: string
    weekly_litres: string
  } | null
}

export interface CowHistoryItem {
  id: number
  production_date: string
  session: MilkingSession
  quantity_litres: number
  notes?: string
  recorded_at: string
}

export interface MissingCowRef {
  id: number
  cow_code: string
  display_name: string
}

export interface DailyProductionSummary {
  date: string
  morning_litres: string
  evening_litres: string
  daily_total_litres: string
  active_cows: number
  producing_cows: number
  missing_entries: number
  missing_morning_cows: MissingCowRef[]
  missing_evening_cows: MissingCowRef[]
}

export interface ProductionLimits {
  min_session_litres: number
  warning_session_litres: number
  max_session_litres: number
}
