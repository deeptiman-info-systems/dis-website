import { ErrorHandler, Injectable, Injector } from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(private injector: Injector) {}

  handleError(error: Error | null): void {
    if (!error) {
      return;
    }

    const chunkFailedMessage = /Loading chunk \d+ failed/g;
    if (chunkFailedMessage.test(error.message)) {
      window.location.reload();
      return;
    }

    this.logErrorToConsole(error);
    this.logErrorToServer(error);
  }

  private logErrorToConsole(error: Error): void {
    console.error('Global Error:', error);
  }

  private logErrorToServer(error: Error): void {
    try {
      const errorData = {
        message: error.message,
        stack: error.stack,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        userAgent: navigator.userAgent,
      };

      console.log('Error would be sent to server:', errorData);
    } catch (e) {
      console.error('Failed to log error to server:', e);
    }
  }
}
