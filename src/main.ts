import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { LoginPageComponent } from './app/login-page/login-page.component'; // นำเข้า LoginPageComponent

platformBrowserDynamic().bootstrapModule(LoginPageComponent)  // บูตจาก LoginPageComponent
  .catch(err => console.error(err));
