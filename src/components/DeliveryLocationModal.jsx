import React, { useState } from 'react';

const distritosLima = [
  'Miraflores',
  'San Isidro',
  'Barranco',
  'Surco',
  'San Borja',
  'La Molina',
  'Santiago de Surco',
  'Jesús María',
  'Lince',
  'Magdalena del Mar',
  'San Miguel',
  'Pueblo Libre',
  'Breña',
  'San Luis',
  'Rímac',
  'Pueblo Libre',
  'Ate',
  'La Victoria',
  'Cercado de Lima',
  'El Agustino',
  'Chorrillos',
  'Villa María del Triunfo',
  'Villa El Salvador',
  'San Juan de Lurigancho',
  'San Juan de Miraflores',
  'Lurín',
  'Pachacamac',
  'Santa Anita',
  'Comas',
  'Los Olivos',
];

const DeliveryLocationModal = ({
  open,
  currentLocation,
  onClose,
  onSave,
}) => {
  const [selectedDistrito, setSelectedDistrito] = useState(currentLocation?.district || 'Miraflores');
  const [detalle, setDetalle] = useState(currentLocation?.details || '');

  if (!open) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({
      district: selectedDistrito,
      details: detalle.trim(),
    });
  };

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-center" style={{ zIndex: 2200 }}>
      <div className="bg-white rounded shadow-lg" style={{ width: 'min(95%, 560px)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="d-flex justify-content-between align-items-center p-4 border-bottom">
          <div>
            <h5 className="mb-1">Configurar ubicación de entrega</h5>
            <p className="mb-0 text-muted">Elige distrito y agrega más referencias.</p>
          </div>
          <button type="button" className="btn btn-close" aria-label="Cerrar" onClick={onClose} />
        </div>

        <form className="p-4" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="distrito" className="form-label">Distrito</label>
            <select
              id="distrito"
              className="form-select"
              value={selectedDistrito}
              onChange={(e) => setSelectedDistrito(e.target.value)}
            >
              {distritosLima.map((distrito) => (
                <option key={distrito} value={distrito}>{distrito}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="detalleUbicacion" className="form-label">Descripción / referencias</label>
            <textarea
              id="detalleUbicacion"
              className="form-control"
              rows={4}
              placeholder="Nombre de la calle, número, referencias, piso, etc."
              value={detalle}
              onChange={(e) => setDetalle(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Guardar ubicación
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DeliveryLocationModal;
