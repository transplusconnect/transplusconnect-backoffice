export interface User {
  id:             number;
  username:       string;
  email:          string;
  password:       string;
  remember_token: null;
  status:         "active"|"inactive";
  access_level:   "super-admin"|"manager"|"admin";
  refresh_token:  string;
  created_at:     Date;
  updated_at:     Date;
}
