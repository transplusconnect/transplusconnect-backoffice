export interface Statistics {
  orders_count:             number;
  drivers_count:            number;
  clients_count:            number;
  orders_in_delivery_count: number;
  average_delivery_time:    number;
  monthly_revenue:number|null;
  platform_commission:number|null;
}

export interface FrequencyStats {
  x:string;
  y:number;
}

export interface PercentageStats {
  insurance_percentage:number;
  non_insurance_percentage:number;
}
