export interface Asset {
  name?: string;
  asset_name: string;
  serial_number: string;
  customer: string;
  ac_type: string;
  brand: string;
  model: string;
  capacity: string;
  install_date: string;
  status: string;
  last_service_date?: string;
  next_service_date?: string;
}

export interface ServiceReport {
  name?: string;
  customer: string;
  ac_asset: string;
  service_date: string;
  engineer: string;
  work_done: string;
  parts_replaced: string;
  next_service_due?: string;
}

export interface AMCContract {
  name?: string;
  client: string;
  ac_asset: string;
  start_date: string;
  end_date: string;
  status: string;
  amount?: number;
}
