import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react';

function App() {
  const initialGuests = [
    {
      id: 1,
      name: "Anna Kowalska",
      email: "anna@example.com",
      phone: "+48501123456",
      ticketType: "standard",
    },
    {
      id: 2,
      name: "Jan Nowak",
      email: "jan@example.com",
      phone: "+48602123456",
      ticketType: "vip",
    },
    {
      id: 3,
      name: "Maria Wiśniewska",
      email: "maria@example.com",
      phone: "+48603123456",
      ticketType: "student",
    },
  ];

  const [GuestData, setGuestData] = useState({
    id: 0,
    name: "",
    email: "",
    phone: "",
    ticketType: "",
  });

  const [errors, setErrors] = useState({});
   const [submittedGuest, setSubmittedGuest] = useState<any>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    console.log(event.target.value);
    setGuestData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    // if (!validateForm()) {
    //   return;
    // }


    console.log("Formularz został wysłany!");
    console.log(GuestData);

    setSubmittedGuest(GuestData);
  }

  function validateForm() {
    const newErrors = {};

    if (
      GuestData.name.trim().length < 3 ||
      GuestData.name.trim().length > 20
    ) {
      //newErrors = "Imię musi mieć od 3 do 20 znaków.";
    }
  }

  function GuestItem({ submittedGuest }: any) {
    return (
      <div>
        <article className="list-group-item px-0 py-3">

          <div className="d-flex align-items-center gap-3">

            <div className="guest-avatar">
              MW
            </div>

            <div className="flex-grow-1">
              <div className="fw-semibold">
                {submittedGuest.name}
              </div>
              <div className="small text-secondary">
                {submittedGuest.email}
              </div>
              <div className="small text-secondary">
                {submittedGuest.phone}
              </div>
            </div>

            <div className="text-end">
              <span className="badge bg-success">
                {submittedGuest.ticketType}
              </span>
              <div className="mt-2">
                <button
                  className="btn btn-sm btn-outline-danger"
                  type="button"
                >
                  Usuń
                </button>
              </div>
            </div>

          </div>

        </article>
      </div>
    )
  }

  function GuestForm() {
    return (
      <form onSubmit={handleSubmit}>
        <label htmlFor="characterName">Character Name: </label>
        <input type="text" name="name" id="name"
          value={GuestData.name} onChange={handleChange} /><br />

        <input type="text" name="email" id="email"
          value={GuestData.email} onChange={handleChange} /><br />

        <input type="text" name="phone" id="phone"
          value={GuestData.phone} onChange={handleChange} /><br />

        <label htmlFor="ticketType">Character Class: </label>
        <select name="ticketType" id="ticketType" value={GuestData.ticketType} onChange={handleChange}>
          <option hidden value="">Choose the Type</option>
          <option value="standard">Standard</option>
          <option value="student">Student</option>
          <option value="vip">VIP</option>
          <option value="premium">Premium</option>
          <option value="speaker">Speaker</option>
        </select><br />
        <button type="submit">Submit Guest</button>
      </form>
    )
  }

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>
              {/* TODO: Registration form */}
              <GuestForm />
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {/* <!-- GUEST 1 --> */}
                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      AK
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Anna Kowalska
                      </div>
                      <div className="small text-secondary">
                        anna@example.com
                      </div>
                      <div className="small text-secondary">
                        501123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        Standard
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>


                {/* <!-- GUEST 2 --> */}
                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      JN
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Jan Nowak
                      </div>
                      <div className="small text-secondary">
                        jan@example.com
                      </div>
                      <div className="small text-secondary">
                        602123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-warning text-dark">
                        VIP
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>


                {/* <!-- GUEST 3 --> */}
                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      MW
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Maria Wiśniewska
                      </div>
                      <div className="small text-secondary">
                        maria@example.com
                      </div>
                      <div className="small text-secondary">
                        603123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-success">
                        Student
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>

                    {submittedGuest && (
                      <GuestItem submittedGuest={submittedGuest} />
                    )}
              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
