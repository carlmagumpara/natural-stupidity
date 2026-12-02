import { twMerge } from 'tailwind-merge'

/**
 * Merge conditional class names and deduplicate conflicting Tailwind utilities.
 * Accepts strings, arrays, falsy values and nested arrays.
 */
export function cn(...inputs) {
  const flat = inputs.flat(Infinity).filter(Boolean)
  return twMerge(flat.join(' '))
}
