// src/feature/auth/utils/authEvents.ts

type AuthEventListener = (reason?: string) => void;

class AuthEventEmitter {
  private listeners: AuthEventListener[] = [];

  subscribe(listener: AuthEventListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  notifySessionExpired(reason = "Your session has expired. Please log in again."): void {
    console.warn("🚨 [AuthEventEmitter] Notifying session expired:", reason);
    this.listeners.forEach((listener) => {
      try {
        listener(reason);
      } catch (e) {
        console.error("Error in auth event listener:", e);
      }
    });
  }
}

export const authEvents = new AuthEventEmitter();

