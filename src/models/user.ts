export interface User {
  id:             number;
  username:       string;
  email:          string;
  password:       string;
  remember_token: null;
  status:         string;
  access_level:   string;
  refresh_token:  string;
  created_at:     Date;
  updated_at:     Date;
}
