import { Routes } from '@angular/router';
import { LoginPageComponent } from './login-page/login-page.component';  // นำเข้า LoginPageComponent

export const routes: Routes = [
  { path: '', component: LoginPageComponent }, // กำหนดให้ LoginPageComponent เป็นหน้าแรก
  { path: '**', redirectTo: '' }  // หากพบเส้นทางที่ไม่รู้จัก จะ redirect ไปที่หน้าแรก
];
