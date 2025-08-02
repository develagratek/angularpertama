import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router'; // ⬅️ tambahkan ini

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true,
})
export class LoginComponent {
  
  username = '';
  password = '';
  loginWarning = '';
  constructor(private http: HttpClient, private router: Router) {}
  onSubmit() {
    this.http.post('http://localhost:8000/api/login', {
      username: this.username,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        alert('Login sukses!');
        // Redirect ke dashboard
        localStorage.setItem('token', 'saya-sudah-login');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        if (err.status === 401) {
          this.loginWarning = 'Username atau password salah!';
        } else {
          alert('Terjadi kesalahan saat login.');
        }
      }
    });
  }
  
}
