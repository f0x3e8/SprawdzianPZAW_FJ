import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useState } from 'react';

type Guest = {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
};

const initialGuests: Guest[] = [
  { id: 1, name: 'Anna Kowalska', email: 'anna@example.com', phone: '+48501123456', ticketType: 'standard' },
  { id: 2, name: 'Jan Nowak', email: 'jan@example.com', phone: '+48602123456', ticketType: 'vip' },
  { id: 3, name: 'Maria Wiśniewska', email: 'maria@example.com', phone: '+48603123456', ticketType: 'student' },
];

const emptyForm = { id: 0, name: '', email: '', phone: '', ticketType: '' };
const emptyErrors = { name: '', email: '', phone: '', ticketType: '' };
const ticketTypes = ['standard', 'student', 'vip', 'premium', 'speaker'];

function validateEmail(email: string) {
  return email.includes('@') && email.includes('.');
}

function validatePhone(phone: string) {
  const cleanPhone = phone.split(' ').join('');
  return /^(\d{9}|\d{12}|\+\d{11})$/.test(cleanPhone);
}

function normalizePhone(phone: string) {
  const cleanPhone = phone.split(' ').join('');
  if (cleanPhone.length === 9) {
    return '+48' + cleanPhone;
  }
  if (cleanPhone.startsWith('+')) {
    return cleanPhone;
  }
  return '+' + cleanPhone;
}

function validateForm(data: Guest) {
  const newErrors = { ...emptyErrors };

  if (data.name.trim().length < 3) {
    newErrors.name = 'Podaj imię i nazwisko (minimum 3 znaki).';
  }
  if (!validateEmail(data.email)) {
    newErrors.email = 'Podaj poprawny adres e-mail.';
  }
  if (!validatePhone(data.phone)) {
    newErrors.phone = 'Podaj 9 cyfr, 12 cyfr lub numer z kierunkowym (+ i 11 cyfr).';
  }
  if (!ticketTypes.includes(data.ticketType)) {
    newErrors.ticketType = 'Wybierz rodzaj biletu.';
  }

  return newErrors;
}

function GuestItem({ guest, onRemove }: { guest: Guest; onRemove: (id: number) => void }) {
  const words = guest.name.trim().split(' ');
  let initials = words[0][0];
  if (words.length > 1) {
    initials += words[words.length - 1][0];
  }
  initials = initials.toUpperCase();

  let ticketColor = 'bg-primary';
  let ticketLabel = 'Standard';
  if (guest.ticketType === 'student') {
    ticketColor = 'bg-success';
    ticketLabel = 'Student';
  } else if (guest.ticketType === 'vip') {
    ticketColor = 'bg-warning text-dark';
    ticketLabel = 'VIP';
  } else if (guest.ticketType === 'premium') {
    ticketColor = 'bg-info text-dark';
    ticketLabel = 'Premium';
  } else if (guest.ticketType === 'speaker') {
    ticketColor = 'bg-secondary';
    ticketLabel = 'Speaker';
  }

  return (
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="guest-avatar">{initials}</div>
        <div className="flex-grow-1">
          <div className="fw-semibold">{guest.name}</div>
          <div className="small text-secondary">{guest.email}</div>
          <div className="small text-secondary">{guest.phone}</div>
        </div>
        <div className="text-end">
          <span className={`badge ${ticketColor}`}>
            {ticketLabel}
          </span>
          <div className="mt-2">
            <button className="btn btn-sm btn-outline-danger" type="button"
              onClick={() => onRemove(guest.id)}>
              Usuń
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function GuestForm({ onAdd }: { onAdd: (data: Guest) => void }) {
  const [guestData, setGuestData] = useState(emptyForm);
  const [errors, setErrors] = useState(emptyErrors);

  return (
    <form noValidate onSubmit={event => {
      event.preventDefault();

      const newErrors = validateForm(guestData);
      setErrors(newErrors);

      if (newErrors.name || newErrors.email || newErrors.phone || newErrors.ticketType) {
        return;
      }

      onAdd({
        ...guestData,
        name: guestData.name.trim(),
        email: guestData.email.trim(),
        phone: normalizePhone(guestData.phone)
      });

      setGuestData(emptyForm);
      setErrors(emptyErrors);
    }}>
      <div className="mb-3">
        <label htmlFor="name">Imię i nazwisko</label><br />
        <input type="text" name="name" id="name"
          value={guestData.name}
          onChange={event => setGuestData({ ...guestData, name: event.target.value })} />
        {errors.name && <div>{errors.name}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="email">Adres e-mail</label><br />
        <input type="email" name="email" id="email"
          value={guestData.email}
          onChange={event => setGuestData({ ...guestData, email: event.target.value })} />
        {errors.email && <div>{errors.email}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="phoneNo">Numer telefonu</label><br />
        <input type="tel" name="phone" id="phoneNo"
          value={guestData.phone}
          onChange={event => setGuestData({ ...guestData, phone: event.target.value })} />
        {errors.phone && <div>{errors.phone}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="ticketType">Rodzaj biletu</label><br />
        <select name="ticketType" id="ticketType"
          value={guestData.ticketType}
          onChange={event => setGuestData({ ...guestData, ticketType: event.target.value })}>
          <option value="">Wybierz rodzaj biletu</option>
          <option value="standard">Standard</option>
          <option value="student">Student</option>
          <option value="vip">VIP</option>
          <option value="premium">Premium</option>
          <option value="speaker">Speaker</option>
        </select>
        {errors.ticketType && <div>{errors.ticketType}</div>}
      </div>

      <button type="submit" className="btn btn-primary w-100">Dodaj uczestnika</button>
    </form>
  );
}

function App() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [nextId, setNextId] = useState(4);
  const capacity = 10;
  const [search, setSearch] = useState('');
  const [ticketFilter, setTicketFilter] = useState('');

  const filteredGuests = guests.filter(guest =>
    guest.name.toLowerCase().includes(search.toLowerCase()) &&
    (ticketFilter === '' || guest.ticketType === ticketFilter)
  );

  function addGuest(data: Guest) {
    if (guests.length >= capacity) {
      return;
    }

    const newGuest = { ...data, id: nextId };
    setGuests([...guests, newGuest]);
    setNextId(nextId + 1);
  }

  function removeGuest(id: number) {
    setGuests(guests.filter(guest => guest.id !== id));
  }

  return (
    <>
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">Event Guest Manager</span>
          <span id="authorName" className="text-white-50">NAZWISKO IMIĘ</span>
        </div>
      </nav>

      <main className="container pb-5">
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.</p>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Zarejestrowani uczestnicy</div>
              <div className="display-6 fw-bold">
                {guests.length} <span className="fs-6 text-secondary">/ {capacity}</span>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Wolne miejsca</div>
              <div className="display-6 fw-bold text-success">{capacity - guests.length}</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Dostępność wydarzenia</div>
              <div className="mt-2">
                <span className={`badge fs-6 ${guests.length < capacity ? 'bg-success' : 'bg-warning text-dark'}`}>
                  {guests.length < capacity ? 'Rejestracja otwarta' : 'Limit miejsc osiągnięty'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">Dodaj uczestnika</h2>
              {guests.length < capacity ? (
                <GuestForm onAdd={addGuest} />
              ) : (
                <p>Wszystkie miejsca sa zajęte</p>
              )}
            </section>
          </div>
          <div className="col-lg-8">
            <section className="card shadow-sm p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 fw-bold mb-0">Lista uczestników</h2>
                <span className="badge bg-primary">{guests.length} uczestników</span>
              </div>

              <div className="row g-2 mb-4">
                <div className="col-md-7">
                  <input
                    type="text"
                    placeholder="Szukaj uczestnika..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                  />
                </div>
                <div className="col-md-5">
                  <select
                    value={ticketFilter}
                    onChange={event => setTicketFilter(event.target.value)}
                  >
                    <option value="">Wszystkie bilety</option>
                    <option value="standard">Standard</option>
                    <option value="student">Student</option>
                    <option value="vip">VIP</option>
                    <option value="premium">Premium</option>
                    <option value="speaker">Speaker</option>
                  </select>
                </div>
              </div>

              <div className="list-group list-group-flush">
                {filteredGuests.map(guest => (
                  <GuestItem key={guest.id} guest={guest} onRemove={removeGuest} />
                ))}
              </div>
              {filteredGuests.length === 0 && (
                <div className="text-center text-secondary py-4">Brak uczestników spełniających kryteria</div>
              )}
            </section>
          </div>
        </div>
        <footer className="text-center text-secondary small mt-5">Event Guest Manager &copy; 2026</footer>
      </main>
    </>
  );
}

export default App;
