import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Every shadcn component uses this
// cn('px-4 py-2', isActive && 'bg-blue-500', className)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}