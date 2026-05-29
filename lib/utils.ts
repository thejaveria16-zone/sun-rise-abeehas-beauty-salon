import { clsx, type ClassValue } from "clsx";
import { business } from "./data";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function whatsappUrl(message = "Hello Sun Rise by Abeeha's Beauty Salon, I would like to book an appointment.") {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
