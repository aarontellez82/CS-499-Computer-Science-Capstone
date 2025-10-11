import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { Router } from '@angular/router';
import { AuthService } from '../services/authentication';
import { User } from '../models/user';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // Include FormsModule to work with ngModel
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {

  // Define variables for the component
  public formError: string = ''; // To hold form error messages
  submitted = false;             // Flag for form submission
  credentials = {                // Object to store user input
    name: '',
    email: '',
    password: ''
  };

  // Constructor initializes Router and AuthenticationService
  constructor(
    private router: Router,
    private authenticationService: AuthService
  ) { }

  ngOnInit(): void { }

  // Method triggered when user clicks "Sign In!"
  // Checks required fields and calls doLogin() if valid
  public onLoginSubmit(): void {
    this.formError = '';
    if (!this.credentials.email || !this.credentials.password || !this.credentials.name) {
      this.formError = 'All fields are required, please try again';
      this.router.navigateByUrl('#'); // Return to login page
    } else {
      this.doLogin();
    }
  }

  // Performs the login operation
  // Builds a User object, calls AuthenticationService.login, and redirects if logged in
  private doLogin(): void {
    let newUser = {
      name: this.credentials.name,
      email: this.credentials.email
    } as User;

    // console.log('LoginComponent::doLogin');
    // console.log(this.credentials);

    this.authenticationService.login(newUser, this.credentials.password);

    if (this.authenticationService.isLoggedIn()) {
      // console.log('Router::Direct');
      this.router.navigate(['']); // Redirect immediately
    } else {
      // Wait 3 seconds and check again due to async web communication issues
      var timer = setTimeout(() => {
        if (this.authenticationService.isLoggedIn()) {
          // console.log('Router::Pause');
          this.router.navigate(['']); // Redirect after delay
        }
      }, 3000);
    }
  }
}
