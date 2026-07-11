import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: string;
  title?: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  // Use Angular Signals to track the list of active toasts
  toasts = signal<ToastMessage[]>([]);

  show(message: string, type: ToastMessage['type'] = 'info', title?: string, duration: number = 4000) {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastMessage = { id, title, message, type, duration };
    
    // Append the new toast to the signal array
    this.toasts.update((current) => [...current, newToast]);
    
    // Automatically remove after the specified duration
    setTimeout(() => {
      this.remove(id);
    }, duration);
  }

  remove(id: string) {
    this.toasts.update((current) => current.filter((t) => t.id !== id));
  }
}
