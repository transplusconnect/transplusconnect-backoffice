export interface CreateAppUser{
  first_name: string,
  last_name: string,
  email: string,
  password: string,
  phone_number: string,
  avatar: string,
  verified: boolean,
  role: "Client"|"Driver",
}
