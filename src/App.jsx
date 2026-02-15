import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import TicketResult from "./assets/components/TicketResult";

export default function App() {
  const [km, setKm] = useState("");
  const [age, setAge] = useState("");

  // --- LOGICA DI CALCOLO ---
  const pricePerKm = 0.21;
  let totalPrice = km * pricePerKm;
  let discountLabel = "Tariffa Standard";

  if (age !== "" && age < 18) {
    totalPrice *= 0.8;
    discountLabel = "Sconto Minorenni (20%)";
  } else if (age >= 65) {
    totalPrice *= 0.6;
    discountLabel = "Sconto Over 65 (40%)";
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg p-4 border-0">
            <h2 className="text-center mb-4 fw-bold">Calcolo del Biglietto</h2>

            <div className="mb-3">
              <label className="form-label small fw-bold">
                KM DA PERCORRERE
              </label>
              <input
                type="number"
                className="form-control form-control-lg"
                value={km}
                onChange={(e) => setKm(e.target.value)}
                placeholder="Inserisci km..."
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold">ETÀ PASSEGGERO</label>
              <input
                type="number"
                className="form-control form-control-lg"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Inserisci età..."
              />
            </div>

            {/* Mostriamo il risultato solo se sono stati inseriti i km */}
            {km > 0 && (
              <TicketResult km={km} price={totalPrice} label={discountLabel} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
