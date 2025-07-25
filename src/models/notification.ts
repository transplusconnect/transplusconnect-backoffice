export interface Notification {
  id:         string;
  type:       string;
  title:      string;
  message:    string;
  data:       NotificationData;
  read_at:    Date|null;
  user_id:    string;
  created_at: Date;
  updated_at: Date;
}

export interface NotificationData {
  type:     string;
  [key:string]: any;
}
