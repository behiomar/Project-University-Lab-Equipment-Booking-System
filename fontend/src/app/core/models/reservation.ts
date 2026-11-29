export interface Reservation {
  id: number;
  user_id: number;
  equipment_id: number;
  equipment_name?: string;
  start_date: string;
  end_date: string;
  status: string;
}