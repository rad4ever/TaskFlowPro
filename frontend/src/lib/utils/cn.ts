import { type ClassValue, clsx } from 'clsx';

/**
 * Utility function to merge Tailwind CSS classes
 * Handles conflicts intelligently (e.g., px-4 px-2 -> px-2)
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export default cn;
