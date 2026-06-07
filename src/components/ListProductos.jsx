import React, { useState, useEffect, useMemo } from 'react';
import {productoService} from '../services/productoService';
import FormularioProducto from './FormularioProducto';

const ListProductos = ({onAgregarCarrito, searchQuery, categoryFilter}) => {
    const [productos, setProductos] = useState([]);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const query = searchQuery?.trim().toLowerCase();
    const productosFiltrados = useMemo(() => {
        let resultado = productos;
        
        // Filtro por categoría
        if (categoryFilter) {
            resultado = resultado.filter((producto) => 
                (producto.categoria || '').toLowerCase() === categoryFilter.toLowerCase()
            );
        }
        
        // Filtro por búsqueda
        if (query) {
            resultado = resultado.filter((producto) => {
                const texto = `${producto.name || ''} ${producto.descripcion || ''} ${producto.categoria || ''}`.toLowerCase();
                return texto.includes(query);
            });
        }
        
        return resultado;
    }, [productos, query, categoryFilter]);

    useEffect(() => { //aqui dentro se ejecutan las funciones automticas cuando cargue la página
        const fetchProductos = async () => {
            try {
                const data = await productoService.getProductos();
                setProductos(data);
            } catch (error) {
                console.error('Error al obtener productos:', error);
                setError('No se pudieron cargar los productos.');
            } finally {
                setLoading(false);
            }
        };

        fetchProductos();
    }, []);

    //funcion para clickear un producto y mostrar su detalle
    const handleProductoClick = (producto) => {
        setProductoSeleccionado(producto);
    };



    return (
        <div className="container mt-5" id="productos-list">
            {loading ? (
                <p className="text-center text-muted">Cargando productos...</p>
            ) : error ? (
                <p className="text-center text-danger">{error}</p>
            ) : (
                <div className="row row-cols-1 row-cols-md-4 g-4">
                    {productosFiltrados.length > 0 ? (
                        productosFiltrados.map((producto) => (
                            <div className="col" key={producto.id}>
                                <div className="card h-100"
                                    onClick={() => handleProductoClick(producto)}
                                    role="button"
                                    tabIndex={0}>
                                    <div className="card-body">
                                        <div>
                                            <h3>{producto.name}</h3>
                                            <img src={`/${producto.imagenurl}`} alt={producto.name} className="img-fluid mb-3" />
                                            <p>${producto.precio.toFixed(2)}</p>
                                            <p>{producto.descripcion}</p>
                                        </div>
                                        <div className='mt-3'>
                                            <button className="btn btn-primary w-100" onClick={(e) => {
                                                e.stopPropagation(); // Evita que el clic en el botón active el clic en la tarjeta
                                                onAgregarCarrito(producto);
                                            }}>
                                                🛒 Agregar al Carrito
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-12">
                            <p className="text-center text-muted">No hay productos disponibles.</p>
                        </div>
                    )}
                </div>
            )}
            <FormularioProducto
                producto={productoSeleccionado}
                onClose={() => setProductoSeleccionado(null)}
            />
        </div>
    );
};

export default ListProductos;