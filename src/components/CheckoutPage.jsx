import React from 'react';

const CheckoutPage = ({
  open,
  carrito,
  deliveryLocation,
  onBack,
  onConfirmOrder,
  onUpdateLocation,
}) => {
  if (!open) return null;

  const totalItems = carrito.reduce((sum, item) => sum + (item.cantidad || 1), 0);
  const subtotal = carrito.reduce((sum, item) => sum + (item.precio || 0) * (item.cantidad || 1), 0);

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-center" style={{ zIndex: 2000 }}>
      <div className="bg-white rounded shadow-lg" style={{ width: 'min(90%, 700px)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="p-4 border-bottom d-flex justify-content-between align-items-center">
          <div>
            <h4 className="mb-1">Resumen de compra</h4>
            <p className="mb-0 text-muted">Revisa tu pedido antes de finalizar.</p>
          </div>
          <button type="button" className="btn btn-close" aria-label="Cerrar" onClick={onBack} />
        </div>

        <div className="p-4">
          <div className="mb-4">
            <h6>Dirección de entrega</h6>
            <div className="d-flex flex-column flex-md-row gap-2 align-items-start align-items-md-center">
              <div>
                {deliveryLocation && deliveryLocation.district ? (
                  <>
                    <p className="mb-1"><strong>{deliveryLocation.district}</strong></p>
                    <p className="mb-0 text-muted small">{deliveryLocation.details || 'Sin referencia adicional'}</p>
                  </>
                ) : (
                  <p className="mb-0 text-muted">No configurada aún</p>
                )}
              </div>
              <button type="button" className="btn btn-sm btn-outline-primary" onClick={onUpdateLocation}>
                Cambiar ubicación
              </button>
            </div>
          </div>

          <div className="mb-4">
            <h6>Productos en el carrito</h6>
            {carrito.length === 0 ? (
              <p className="text-muted">No hay productos en el carrito.</p>
            ) : (
              <div className="list-group">
                {carrito.map((item) => (
                  <div key={item.id} className="list-group-item border-0 px-0 py-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <strong>{item.name}</strong>
                        <p className="mb-1 text-muted small">Cantidad: {item.cantidad || 1}</p>
                        <p className="mb-0 text-muted small">Precio unitario: ${item.precio.toFixed(2)}</p>
                      </div>
                      <div className="text-end">
                        <strong>${((item.precio || 0) * (item.cantidad || 1)).toFixed(2)}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mb-4 border-top pt-3">
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Total de artículos</span>
              <strong>{totalItems}</strong>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Envío</span>
              <strong>{subtotal > 0 ? '$0.00' : '$0.00'}</strong>
            </div>
          </div>

          <div className="d-grid gap-2">
            <button className="btn btn-success" type="button" onClick={onConfirmOrder} disabled={carrito.length === 0}>
              Confirmar pedido
            </button>
            <button className="btn btn-outline-secondary" type="button" onClick={onBack}>
              Volver al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
