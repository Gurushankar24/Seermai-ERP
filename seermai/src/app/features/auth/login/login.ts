import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServices } from '../../../core/services/auth.services';
import { Router } from '@angular/router';
import { Dashboard } from '../dashboard/dashboard';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authService = inject(AuthServices);
  private fb = inject(FormBuilder);
  private router = inject(Router)

  isLoading = false;

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    remember: [false],
  });

  handleLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    //console.log(this.loginForm.value);
    // Fake API delay
    const isLoggedIn = this.authService.login({
      username: this.loginForm.get('username')?.value || '',
      password: this.loginForm.get('password')?.value || '',
      remember: this.loginForm.get('remember')?.value || false,
    });
    if(isLoggedIn){
      this.isLoading = false
      this.authService.saveUser(isLoggedIn, "UserInfo")
      this.navigateDashBoard();
    }
    else{
      this.isLoading =false
      //need to create a toastr message to notify that the user credential is wrong
    }
  }

   navigateDashBoard(){
    this.router.navigate(['/dashboard'])
   }
}
