import { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';

const Presupuesto = () => {
  const { presupuestoMensual, setPresupuesto } = useAppContext();
  const [monto, setMonto] = useState(presupuestoMensual.toString());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const montoNumerico = parseFloat(monto);
    if (!isNaN(montoNumerico) && montoNumerico > 0) {
      setPresupuesto(montoNumerico);
      alert('Presupuesto mensual establecido correctamente');
    } else {
      alert('Por favor ingrese un monto válido');
    }
  };

  return (
    <div style={{
      backgroundColor: 'white',
      padding: '1.5rem',
      borderRadius: '8px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      marginBottom: '2rem'
    }}>
      <h3 style={{ marginBottom: '1rem' }}>Presupuesto Mensual</h3>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', alignItems: 'end' }}>
        <div style={{ flex: 1 }}>
          <label>Monto del presupuesto mensual:</label>
          <input
            type="number"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            placeholder="Ingrese el monto"
            style={{
              width: '100%',
              padding: '8px',
              marginTop: '4px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
            required
          />
        </div>
        
        <button
          type="submit"
          style={{
            padding: '8px 16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Establecer
        </button>
      </form>
      
      {presupuestoMensual > 0 && (
        <div style={{ marginTop: '1rem', fontSize: '14px', color: '#666' }}>
          Presupuesto actual: ${presupuestoMensual.toLocaleString()}
        </div>
      )}
    </div>
  );
};

export default Presupuesto;
