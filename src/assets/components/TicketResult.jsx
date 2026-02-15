export default function TicketResult({ km, price, label }) {
  return (
    <div className="mt-4 p-3 bg-light border rounded shadow-sm animate__animated animate__fadeIn">
      <h5 className="text-secondary border-bottom pb-2">Il tuo Biglietto</h5>
      <p className="mb-1">
        Distanza: <strong>{km} km</strong>
      </p>
      <p className="mb-1">
        Tipo: <span className="badge bg-info text-dark">{label}</span>
      </p>
      <hr />
      <h3 className="text-primary text-center">Totale: € {price.toFixed(2)}</h3>
    </div>
  );
}
