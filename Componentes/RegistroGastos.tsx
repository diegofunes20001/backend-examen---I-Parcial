


import { useState, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';

const RegistroGastos = () => {
  const {
    presupuestoMensual,
    gastos,
    categorias,
    agregarGasto,
    cargarGastos,
    agregarCategoria,
    getTotalGastos,
    getPorcentajePresupuesto
  } = useAppContext();

  const [formData, setFormData] = useState({
    categoria: '',
    monto: '',
    descripcion: '',
    fecha: new Date().toISOString().split('T')[0]
  });

  const [nuevaCategoria, setNuevaCategoria] = useState('');
  const [mostrarNuevaCategoria, setMostrarNuevaCategoria] = useState(false);

  useEffect(() => {
    cargarGastos();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.categoria || !formData.monto) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    await agregarGasto({
      categoria: formData.categoria,
      monto: parseFloat(formData.monto),
      descripcion: formData.descripcion,
      fecha: formData.fecha
    });

    setFormData({
      categoria: '',
      monto: '',
      descripcion: '',
      fecha: new Date().toISOString().split('T')[0]
    });
  };

  const handleAgregarCategoria = () => {
    if (nuevaCategoria.trim()) {
      agregarCategoria(nuevaCategoria.trim());
      setNuevaCategoria('');
      setMostrarNuevaCategoria(false);
    }
  };

  const porcentajePresupuesto = getPorcentajePresupuesto();
  const totalGastos = getTotalGastos();

  const getAlertStyle = () => {
    if (porcentajePresupuesto >= 100) {
      return { backgroundColor: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb' };
    } else if (porcentajePresupuesto >= 80) {
      return { backgroundColor: '#fff3cd', color: '#856404', border: '1px solid #ffeaa7' };
    }
    return null;
  };

  const alertStyle = getAlertStyle();

  return (
    <div>
      {/* Budget Alert */}
      {presupuestoMensual > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <div style={{
            padding: '1rem',
            backgroundColor: '#e7f3ff',
            border: '1px solid #b3d9ff',
            borderRadius: '4px',
            marginBottom: '1rem'
          }}>
            <strong>Presupuesto: ${presupuestoMensual.toLocaleString()}</strong>
            <br />
            Total gastado: ${totalGastos.toLocaleString()} ({porcentajePresupuesto.toFixed(1)}%)
          </div>

          {alertStyle && (
            <div style={{
              ...alertStyle,
              padding: '1rem',
              borderRadius: '4px',
              marginBottom: '1rem',
              fontWeight: 'bold'
            }}>
              {porcentajePresupuesto >= 100 
                ? 'Has superado el límite del presupuesto, debes ajustar gastos'
                : 'Has alcanzado el 80% del presupuesto establecido'
              }
            </div>
          )}
        </div>
      )}

      {/* Expense Form */}
      <div style={{
        backgroundColor: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <h3 style={{ marginBottom: '1rem' }}>Registrar Nuevo Gasto</h3>
        
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label>Categoría *:</label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'end' }}>
                <select
                  value={formData.categoria}
                  onChange={(e) => setFormData({...formData, categoria: e.target.value})}
                  style={{
                    flex: 1,
                    padding: '8px',
                    marginTop: '4px',
                    border: '1px solid #ddd',
                    borderRadius: '4px'
                  }}
                  required
                >
                  <option value="">Seleccionar categoría</option>
                  {categorias.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                
                <button
                  type="button"
                  onClick={() => setMostrarNuevaCategoria(!mostrarNuevaCategoria)}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  +
                </button>
              </div>
            </div>
            
            <div>
              <label>Monto *:</label>
              <input
                type="number"
                step="0.01"
                value={formData.monto}
                onChange={(e) => setFormData({...formData, monto: e.target.value})}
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
          </div>

          {mostrarNuevaCategoria && (
            <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'end' }}>
                <div style={{ flex: 1 }}>
                  <label>Nueva categoría:</label>
                  <input
                    type="text"
                    value={nuevaCategoria}
                    onChange={(e) => setNuevaCategoria(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px',
                      marginTop: '4px',
                      border: '1px solid #ddd',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAgregarCategoria}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Agregar
                </button>
              </div>
            </div>
          )}

          <div style={{ marginBottom: '1rem' }}>
            <label>Descripción:</label>
            <input
              type="text"
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              style={{
                width: '100%',
                padding: '8px',
                marginTop: '4px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Fecha:</label>
            <input
              type="date"
              value={formData.fecha}
              onChange={(e) => setFormData({...formData, fecha: e.target.value})}
              style={{
                width: '100%',
                padding: '8px',
                marginTop: '4px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#0070f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Registrar Gasto
          </button>
        </form>
      </div>

      {/* Expense List */}
      <div style={{
        backgroundColor: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '1rem' }}>Gastos Registrados</h3>
        
        {gastos.length === 0 ? (
          <p style={{ color: '#666' }}>No hay gastos registrados</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'left' }}>Fecha</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'left' }}>Categoría</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'left' }}>Descripción</th>
                  <th style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'right' }}>Monto</th>
                </tr>
              </thead>
              <tbody>
                {gastos.map((gasto, index) => (
                  <tr key={gasto.id || index}>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>{gasto.fecha}</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>{gasto.categoria}</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>{gasto.descripcion || '-'}</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'right' }}>
                      ${gasto.monto.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistroGastos;