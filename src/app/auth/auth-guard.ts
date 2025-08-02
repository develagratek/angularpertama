import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
//import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const isLoggedIn = !!localStorage.getItem('token'); // Ganti sesuai logikamu
  const router = inject(Router);

  if (!isLoggedIn) {
    console.log('User not logged in');
    router.navigate(['/login']);
    return false;
  }

  return true;
};
