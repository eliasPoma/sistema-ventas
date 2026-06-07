import React from "react";


const FormularioProducto = ({ producto, onClose }) => {

    if(!producto) return null;

    return (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={1} role="dialog">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0">
                    <div className="modal-header bg-danger text-white">
                        <h5 className="modal-title font-weight-bold">Detalle del Producto</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                    </div>
                    <div className="modal-body p-4">
                        <h3>{producto.name}</h3>
                        <div className="text-center fw-bold text-dark mb-3"> 
                            <img 
                                src={`/${producto.imagenurl}`}
                                alt={producto.name}
                                className="img-fluid rounded mb-3"
                            />

                        </div>
                        
                        <p><strong>Precio:</strong> ${producto.precio.toFixed(2)}</p>
                        <p><strong>Descripción:</strong> {producto.descripcion}</p>
                        <p><strong>Stock:</strong> {producto.stock}</p>
                        <p><strong>Categoria:</strong> {producto.categoria}</p>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default FormularioProducto;