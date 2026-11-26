import { useEffect, useState } from "react";
import { emergencyContacts, medicalProfile, type Contact } from "./sample-data";

// Saves data in this browser (localStorage), so edits stay after a refresh.
// It starts with the sample data, then loads saved data once the page is open.
function useSaved<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);
  useEffect(() => {
    const raw = localStorage.getItem(key);
    if (raw) {
      try { setValue(JSON.parse(raw) as T); } catch { /* ignore broken data */ }
    }
  }, [key]);
  const save = (next: T) => { setValue(next); localStorage.setItem(key, JSON.stringify(next)); };
  const reset = () => { setValue(fallback); localStorage.removeItem(key); };
  return [value, save, reset] as const;
}

export type MedicalProfile = typeof medicalProfile;
export const useMedicalProfile = () => useSaved<MedicalProfile>("lifelink-medical", medicalProfile);
export const useContacts = () => useSaved<Contact[]>("lifelink-contacts", emergencyContacts);
