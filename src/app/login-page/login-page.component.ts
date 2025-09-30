// login-page.component.ts
import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component'; // นำเข้า NavbarComponent

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [NavbarComponent], // เพิ่ม NavbarComponent ใน imports
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {
  // Logic ของ LoginPageComponent
}
