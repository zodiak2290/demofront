import { Injectable } from '@angular/core';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { collection, Firestore, getDocs, getFirestore } from 'firebase/firestore';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EmpresaService {
  public readonly db: Firestore;

  constructor() {
    const firebaseApp = getApps().some((app) => app.name === '[DEFAULT]')
      ? getApp()
      : initializeApp(environment.firebase);
    this.db = getFirestore(firebaseApp);
  }

  async getHabilidades() {
    return getDocs(collection(this.db, 'habilidades'));
  }
}
