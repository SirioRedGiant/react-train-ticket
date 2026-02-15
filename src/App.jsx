import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  // 1. STATO PER GLI INPUT
  const [km, setKm] = useState("");
  const [age, setAge] = useState("");

  // 2. LOGICA DI CALCOLO (Si aggiorna ad ogni render)
  const pricePerKm = 0.21;
  let totalPrice = km * pricePerKm;
  let discountLabel = "Prezzo Standard";

  if (age !== "" && age < 18) {
    totalPrice *= 0.8; // Sconto 20%
    discountLabel = "Sconto Minorenni (20%)";
  } else if (age >= 65) {
    totalPrice *= 0.6; // Sconto 40%
    discountLabel = "Sconto Over 65 (40%)";
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Calcola Biglietto Treno</h2>

            {/* Input Chilometri */}
            <div className="mb-3">
              <label className="form-label fw-bold">
                Chilometri da percorrere:
              </label>
              <input
                type="number"
                className="form-control"
                placeholder="Es. 100"
                value={km}
                onChange={(e) => setKm(e.target.value)}
              />
            </div>

            {/* Input Età */}
            <div className="mb-3">
              <label className="form-label fw-bold">Età Passeggero:</label>
              <input
                type="number"
                className="form-control"
                placeholder="Es. 25"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            {/* OUTPUT (Mostrato solo se i km sono inseriti) */}
            {km > 0 && (
              <div className="mt-4 p-3 bg-light border rounded">
                <h5>Riepilogo Viaggio:</h5>
                <p className="mb-1">
                  Distanza: <strong>{km} km</strong>
                </p>
                <p className="mb-1">
                  Tariffa:{" "}
                  <span className="badge bg-info">{discountLabel}</span>
                </p>
                <hr />
                <h4 className="text-primary">
                  Prezzo Finale: € {totalPrice.toFixed(2)}
                </h4>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
