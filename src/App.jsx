import React, { useState, useEffect } from "react"; // 1. Agregamos useState
import ListProductos from "./components/ListProductos";
import CarritoDrawer from "./components/CarritoDrawer";
import CheckoutPage from "./components/CheckoutPage";
import DeliveryLocationModal from "./components/DeliveryLocationModal";
import AuthModal from "./components/AuthModal";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import NavPrincipal from "./components/NavPrincipal";

function App() {
  // 2. Declaramos el estado del carrito y otros estados necesarios
  const [carrito, setCarrito] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isDeliveryOpen, setIsDeliveryOpen] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState({ district: '', details: '' });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [usuario, setUsuario] = useState(null);

  // Cargar usuario desde localStorage al iniciar
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCategoryFilter('');
  };

  const handleSelectCategory = (category) => {
    setCategoryFilter(category);
    setSearchQuery('');
    
    // Scroll suave hacia la lista de productos
    setTimeout(() => {
      const productosSection = document.getElementById('productos-list');
      if (productosSection) {
        productosSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const openCheckout = () => setIsCheckoutOpen(true);
  const closeCheckout = () => setIsCheckoutOpen(false);
  const openDelivery = () => setIsDeliveryOpen(true);
  const closeDelivery = () => setIsDeliveryOpen(false);
  const openAuth = () => setIsAuthOpen(true);
  const closeAuth = () => setIsAuthOpen(false);

  const handleLogin = (userData) => {
    setUsuario(userData);
  };

  const handleRegister = (userData) => {
    setUsuario(userData);
  };

  const handleLogout = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
  };

  const incrementarCantidad = (productoId) => {
    setCarrito((prev) => prev.map((item) =>
      item.id === productoId ? { ...item, cantidad: (item.cantidad || 1) + 1 } : item
    ));
  };

  const decrementarCantidad = (productoId) => {
    setCarrito((prev) => prev.map((item) =>
      item.id === productoId ? { ...item, cantidad: Math.max((item.cantidad || 1) - 1, 1) } : item
    ));
  };

  const quitarProducto = (productoId) => {
    setCarrito((prev) => prev.filter((item) => item.id !== productoId));
  };

  const configurarUbicacion = () => {
    openDelivery();
  };

  const continuarCompra = () => {
    closeCart();
    openCheckout();
  };

  const confirmarPedido = () => {
    if (!deliveryLocation.district || !deliveryLocation.details) {
      alert('Por favor configura la ubicación de entrega antes de continuar.');
      return;
    }

    alert(`Pedido confirmado!\nTotal de productos: ${carrito.reduce((sum, item) => sum + (item.cantidad || 1), 0)}\nDirección: ${deliveryLocation.district} - ${deliveryLocation.details}\nTotal a pagar: $${carrito.reduce((sum, item) => sum + (item.precio || 0) * (item.cantidad || 1), 0).toFixed(2)}`);
    setCarrito([]);
    closeCheckout();
  };

  // 3. Creamos la función para agregar los productos al carrito
  const agregarAlCarrito = (producto) => {
    setCarrito((prevCarrito) => {
      const existe = prevCarrito.find((item) => item.id === producto.id);
      if (existe) {
        return prevCarrito.map((item) =>
          item.id === producto.id ? { ...item, cantidad: (item.cantidad || 1) + 1 } : item
        );
      }
      return [...prevCarrito, { ...producto, cantidad: 1 }];
    });
  };

  // 4. Calculamos el total de productos agregados para el Nav
  const totalItems = carrito.reduce((total, item) => total + (item.cantidad || 1), 0);

  return (
    <div className="App">
      {/* Ahora totalItems sí existe y se pasa correctamente */}
      <NavPrincipal 
        totalItems={totalItems} 
        onSearch={handleSearch} 
        onOpenCart={openCart} 
        onSelectCategory={handleSelectCategory}
        usuario={usuario}
        onOpenAuth={openAuth}
        onLogout={handleLogout}
      />
      
      {/* 5. Agregamos clases de Bootstrap para empujar el contenido abajo del Nav fixed-top */}
      <div className="pt-5 mt-4">

        <div id="carouselExampleAutoplaying" className="carousel slide container-fluid px-0 mb-5" data-bs-ride="carousel">
          <div className="carousel-inner rounded shadow">
            <div className="carousel-item active" data-bs-interval="2000">
              <img src="/promo1.png" className="d-block w-100" alt="promo1"/>
            </div>
            <div className="carousel-item" data-bs-interval="2000">
              <img src="/promo2.png" className="d-block w-100" alt="promo2"/>
            </div>
            <div className="carousel-item" data-bs-interval="2000">
              <img src="/promo3.png" className="d-block w-100" alt="promo3"/>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>

        {/* Ahora agregarAlCarrito sí existe y se pasa correctamente */}
        <ListProductos onAgregarCarrito={agregarAlCarrito} searchQuery={searchQuery} categoryFilter={categoryFilter} />
      </div>
      <CarritoDrawer
        open={isCartOpen}
        onClose={closeCart}
        carrito={carrito}
        onIncrement={incrementarCantidad}
        onDecrement={decrementarCantidad}
        onRemove={quitarProducto}
        onSetDeliveryLocation={configurarUbicacion}
        onContinuePurchase={continuarCompra}
      />
      <DeliveryLocationModal
        open={isDeliveryOpen}
        currentLocation={deliveryLocation}
        onClose={closeDelivery}
        onSave={(location) => {
          setDeliveryLocation(location);
          closeDelivery();
        }}
      />
      <CheckoutPage
        open={isCheckoutOpen}
        carrito={carrito}
        deliveryLocation={deliveryLocation}
        onBack={closeCheckout}
        onConfirmOrder={confirmarPedido}
        onUpdateLocation={configurarUbicacion}
      />
      <AuthModal
        open={isAuthOpen}
        onClose={closeAuth}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </div>
  );
}

export default App;