import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  template: `
    <h1>404 - Halaman tidak ditemukan</h1>
    <a routerLink="/login">Kembali ke Login</a>
  `,
})
export class NotFoundComponent {}
