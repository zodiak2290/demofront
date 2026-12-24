import { Inject, Injectable, InjectionToken } from '@angular/core';
import { getApps, initializeApp } from 'firebase/app';
import { DatabaseReference, getDatabase, ref, set } from 'firebase/database';
import { environment } from 'src/environments/environment';
import { v4 as uuidv4 } from 'uuid';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  fecha: string;
}

export const CONTACT_MESSAGE_WRITER = new InjectionToken<
  (reference: DatabaseReference, data: ContactMessage) => Promise<void>
>('CONTACT_MESSAGE_WRITER', {
  providedIn: 'root',
  factory: () => (reference, data) => set(reference, data),
});

@Injectable({ providedIn: 'root' })
export class ContactoService {
  private readonly app =
    getApps().find((firebaseApp) => firebaseApp.name === 'CVWEB') ??
    initializeApp(environment.realtimefirebase, 'CVWEB');
  private readonly database = getDatabase(this.app);

  constructor(
    @Inject(CONTACT_MESSAGE_WRITER)
    private readonly writeMessage: (
      reference: DatabaseReference,
      data: ContactMessage,
    ) => Promise<void>,
  ) {}

  enviarFormulario(data: ContactMessage): Promise<void> {
    const id = uuidv4();
    return this.writeMessage(ref(this.database, `correos/${id}`), data);
  }
}
