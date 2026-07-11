import { Component, inject } from '@angular/core';
import { ToastService } from '../../shared/ui/toast/toast.service';
import { Toast } from '../../shared/ui/toast/toast';

@Component({
  selector: 'app-button-demo',
  imports: [Toast], // Import the Toast component locally so we can place it in our HTML template
  templateUrl: './button-demo.html',
  styleUrl: './button-demo.scss',
})
export class ButtonDemo {
  private readonly toastService = inject(ToastService);
  
  isLoggingIn = false;
  isSuccess = false;

  triggerLoginDemo() {
    if (this.isLoggingIn) return;
    
    this.isLoggingIn = true;
    
    // Trigger an initial info toast
    this.toastService.show(
      'Authenticating credentials with the secure server...', 
      'info', 
      'Connecting Gateway'
    );
    
    // Simulate login API latency
    setTimeout(() => {
      this.isLoggingIn = false;
      this.isSuccess = true;
      
      // Trigger a success toast
      this.toastService.show(
        'Welcome back to Seermai. Session established.', 
        'success', 
        'Login Successful'
      );
      
      setTimeout(() => {
        this.isSuccess = false;
      }, 2000);
    }, 1800);
  }

  // Demo triggers for different toast types
  showSuccessToast() {
    this.toastService.show(
      'New supervisor role assigned successfully.', 
      'success', 
      'Success Alert'
    );
  }

  showErrorToast() {
    this.toastService.show(
      'Failed to load payroll configuration. Please retry.', 
      'error', 
      'API Error'
    );
  }

  showWarningToast() {
    this.toastService.show(
      'Punch-out timeframe is approaching. Please record attendance.', 
      'warning', 
      'Shift Notice'
    );
  }

  showInfoToast() {
    this.toastService.show(
      'A new department folder has been synced to the database.', 
      'info', 
      'System Sync'
    );
  }
}
