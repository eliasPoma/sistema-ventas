import React, { useEffect, useState } from "react";

// Convertimos el código en un componente funcional de React
const NavPrincipal = ({ totalItems, onSearch, onOpenCart, onSelectCategory, usuario, onOpenAuth, onLogout }) => {
    const [searchText, setSearchText] = useState('');
    //Estado para controlar la visibilidad del nav
    const [visible, setVisible] = useState(true);

    useEffect(()=>{
        let temporizadorScroll;
        const manejarScroll = () =>{
            const posisicionActuaal = window.scrollY;
            if(posisicionActuaal === 0){
                setVisible(true);
                if(temporizadorScroll) clearTimeout(temporizadorScroll);
                return;
        }
        setVisible(true);
        if(temporizadorScroll) clearTimeout(temporizadorScroll);

        temporizadorScroll = setTimeout(() => {
            setVisible(false);
        },2000);
        };

        window.addEventListener('scroll', manejarScroll);

        return () => {
            window.removeEventListener('scroll', manejarScroll);
            if(temporizadorScroll) clearTimeout(temporizadorScroll);
        };
    

    },[]);
    return (
        <nav
            className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm fixed-top"
            style={{
                transition: "transform 0.4s ease, opacity 0.4s ease",
                transform: visible ? "translateY(0)" : "translateY(-100%)",
                opacity: visible ? 1 : 0,
                pointerEvents: visible ? "auto" : "none",
            }}
            >
        <div className="container-fluid">
            <a className="navbar-brand fw-bold" href="#">🛒 Mi Tienda</a>
            
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <a className="nav-link active" aria-current="page" href="#">Inicio</a>
                    </li>
                    <li className="nav-item dropdown">
                    <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        Categorías
                    </a>
                    <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Bebidas'); }}>Bebidas</a></li>
                        <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Abarrotes'); }}>Abarrotes</a></li>
                        <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Snacks'); }}>Snacks</a></li>
                        <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); onSelectCategory('Golosinas'); }}>Golosinas</a></li>
                        <li><hr className="dropdown-divider"/></li>
                        <li><a className="dropdown-item" href="#" onClick={(e) => { e.preventDefault(); onSelectCategory(''); }}>Ver todos</a></li>
                    </ul>
                    </li>
                </ul>

            {/* Buscador */}
            <form className="d-flex me-3" role="search" onSubmit={(e) => {
                    e.preventDefault();
                    onSearch(searchText.trim());
                }}>
                <input
                    className="form-control me-2"
                    type="search"
                    placeholder="Buscar producto..."
                    aria-label="Search"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
                <button className="btn btn-outline-light" type="submit">Buscar</button>
            </form>

            {/* Botón flotante del Carrito integrado en tu diseño */}
            <div className="d-flex gap-2 align-items-center">
                {/* Icono de Usuario */}
                <div className="dropdown">
                    <button 
                        className="btn btn-light rounded-pill fw-bold p-2"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        title={usuario ? `Hola ${usuario.nombre}` : "Mi cuenta"}
                    >
                        👤
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end">
                        {usuario ? (
                            <>
                                <li>
                                    <a className="dropdown-item disabled" href="#">
                                        <strong>{usuario.nombre}</strong>
                                    </a>
                                </li>
                                <li>
                                    <a className="dropdown-item small text-muted" href="#">
                                        {usuario.email}
                                    </a>
                                </li>
                                <li><hr className="dropdown-divider" /></li>
                                <li>
                                    <a className="dropdown-item" href="#">Mi perfil</a>
                                </li>
                                <li>
                                    <a className="dropdown-item" href="#">Mis pedidos</a>
                                </li>
                                <li><hr className="dropdown-divider" /></li>
                                <li>
                                    <button 
                                        className="dropdown-item text-danger"
                                        onClick={onLogout}
                                    >
                                        Cerrar sesión
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <button 
                                        className="dropdown-item"
                                        onClick={onOpenAuth}
                                    >
                                        Iniciar sesión / Registrarse
                                    </button>
                                </li>
                            </>
                        )}
                    </ul>
                </div>

                <button type="button" className="btn btn-light position-relative fw-bold px-4 rounded-pill" onClick={onOpenCart}>
                Carrito 
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark text-white">
                    {totalItems}
                </span>
                </button>
            </div>

            </div>
        </div>
        </nav>
    );
};

export default NavPrincipal;