import * as z from 'zod'

export interface AppUser {
  id:           string;
  last_name:    string;
  first_name:   string;
  email:        string;
  role:         string;
  phone_number: string;
  verified:     number;
}

export const appUserSchema = z.object({
  id: z.string(),
  last_name: z.string(),
  first_name: z.string(),
  email: z.string().email(),
  role: z.string(),
  phone_number: z.string(),
  verified: z.number()
})
