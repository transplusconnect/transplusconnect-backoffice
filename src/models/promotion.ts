export interface Promotion {
  id: number;
  code: string;
  discount:number;
  available_usage:number|null;
  usage:number|null;
  start_date:Date;
  end_date:Date;
  status:"active"|"inactive";
  created_at:Date|null;
  updated_at:Date|null;
}
