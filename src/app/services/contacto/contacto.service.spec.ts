import { TestBed } from '@angular/core/testing';
import { CONTACT_MESSAGE_WRITER, ContactMessage, ContactoService } from './contacto.service';

describe('ContactoService', () => {
  let service: ContactoService;
  let writeMessage: jasmine.Spy;

  beforeEach(() => {
    writeMessage = jasmine.createSpy('writeMessage').and.resolveTo();
    TestBed.configureTestingModule({
      providers: [{ provide: CONTACT_MESSAGE_WRITER, useValue: writeMessage }],
    });
    service = TestBed.inject(ContactoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should send form data to the database', async () => {
    const mockData: ContactMessage = {
      name: 'John Doe',
      email: 'john.doe@example.com',
      subject: 'Project inquiry',
      message: 'I would like to discuss a project.',
      fecha: '2026-12-24T00:00:00.000Z',
    };
    await service.enviarFormulario(mockData);
    expect(writeMessage).toHaveBeenCalledOnceWith(jasmine.any(Object), mockData);
    expect(writeMessage.calls.mostRecent().args[0].toString()).toContain('/correos/');
  });

  it('should call enviarFormulario for each form submission', async () => {
    const mockData = (name: string, email: string): ContactMessage => ({
      name,
      email,
      subject: 'Project inquiry',
      message: 'I would like to discuss a project.',
      fecha: '2026-12-24T00:00:00.000Z',
    });
    await service.enviarFormulario(mockData('Alice', 'alice@example.com'));
    await service.enviarFormulario(mockData('Bob', 'bob@example.com'));

    expect(writeMessage).toHaveBeenCalledTimes(2);
    const firstRecordPath = writeMessage.calls.argsFor(0)[0].toString();
    const secondRecordPath = writeMessage.calls.argsFor(1)[0].toString();
    expect(firstRecordPath).not.toBe(secondRecordPath);
  });
});
