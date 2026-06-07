import React from 'react';

const CarritoDrawer = ({
  open,
  onClose,
  carrito,
  onIncrement,
  onDecrement,
  onRemove,
  onSetDeliveryLocation,
  onContinuePurchase,
}) => {
  const totalItems = carrito.reduce((sum, item) => sum + (item.cantidad || 1), 0);
  const subtotal = carrito.reduce((sum, item) => sum + (item.precio || 0) * (item.cantidad || 1), 0);

  if (!open) return null;

  return (
    <>
      <div
        className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
        style={{ zIndex: 1050 }}
        onClick={onClose}
      />
      <aside
        className="position-fixed top-0 end-0 h-100 bg-white shadow-lg border-start"
        style={{ width: '360px', zIndex: 1060, overflowY: 'auto' }}
      >
        <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
          <div>
            <h5 className="mb-1">Carrito de Compras</h5>
            <p className="mb-0 text-muted small">{totalItems} artículo{totalItems === 1 ? '' : 's'}</p>
          </div>
          <button type="button" className="btn btn-close" aria-label="Cerrar" onClick={onClose} />
        </div>

        <div className="p-3">
          {carrito.length === 0 ? (
            <div className="text-center py-5">
              <p className="mb-3">No hay productos en el carrito.</p>
              <button className="btn btn-outline-primary" onClick={onClose}>
                Seguir comprando
              </button>
            </div>
          ) : (
            <>
              <div className="mb-4">
                {carrito.map((item) => (
                  <div key={item.id} className="card mb-3">
                    <div className="row g-0 align-items-center">
                      <div className="col-4">
                        <img
                          src={`/${item.imagenurl}`}
                          alt={item.name}
                          className="img-fluid rounded-start"
                        />
                      </div>
                      <div className="col-8">
                        <div className="card-body py-2 px-3">
                          <h6 className="card-title mb-1">{item.name}</h6>
                          <p className="card-text mb-2 text-muted small">${item.precio.toFixed(2)}</p>
                          <div className="d-flex align-items-center gap-2 mb-2">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => onDecrement(item.id)}
                              disabled={(item.cantidad || 1) <= 1}
                            >
                              -
                            </button>
                            <span className="px-2">{item.cantidad || 1}</span>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => onIncrement(item.id)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => onRemove(item.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-top pt-3 mb-3">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <strong>${subtotal.toFixed(2)}</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Total de artículos</span>
                  <strong>{totalItems}</strong>
                </div>
              </div>

              <div className="d-grid gap-2">
                <button className="btn btn-outline-primary" type="button" onClick={onSetDeliveryLocation}>
                  Configurar ubicación de entrega
                </button>
                <button className="btn btn-danger" type="button" onClick={onContinuePurchase}>
                  Continuar con la compra
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
};

export default CarritoDrawer;
