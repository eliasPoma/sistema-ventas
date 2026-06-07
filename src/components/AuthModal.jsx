import React, { useState } from 'react';

const AuthModal = ({ open, onClose, onLogin, onRegister }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (!email.includes('@')) {
      setError('Email inválido');
      return;
    }

    // Guardar usuario en localStorage (simulación)
    const userData = {
      email,
      nombre: email.split('@')[0],
    };

    localStorage.setItem('usuario', JSON.stringify(userData));
    onLogin(userData);
    resetForm();
    onClose();
  };

  const handleSubmitRegister = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password || !nombre || !confirmPassword) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (!email.includes('@')) {
      setError('Email inválido');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    // Verificar si el usuario ya existe
    const usuariosRegistrados = JSON.parse(localStorage.getItem('usuariosRegistrados') || '[]');
    if (usuariosRegistrados.some(u => u.email === email)) {
      setError('Este email ya está registrado');
      return;
    }

    // Guardar nuevo usuario
    const nuevoUsuario = {
      email,
      nombre,
      password,
    };

    usuariosRegistrados.push(nuevoUsuario);
    localStorage.setItem('usuariosRegistrados', JSON.stringify(usuariosRegistrados));

    // Auto login después de registro
    const userData = {
      email,
      nombre,
    };
    localStorage.setItem('usuario', JSON.stringify(userData));
    onRegister(userData);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setNombre('');
    setConfirmPassword('');
    setError('');
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  return (
    <>
      <div
        className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
        style={{ zIndex: 1050 }}
        onClick={onClose}
      />
      <div
        className="position-fixed top-50 start-50 translate-middle bg-white rounded shadow-lg p-4"
        style={{ zIndex: 1060, width: 'min(95%, 400px)' }}
      >
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="mb-0">{isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}</h5>
          <button
            type="button"
            className="btn btn-close"
            onClick={onClose}
          />
        </div>

        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError('')}
            ></button>
          </div>
        )}

        <form onSubmit={isLogin ? handleSubmitLogin : handleSubmitRegister}>
          {!isLogin && (
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label">
                Nombre Completo
              </label>
              <input
                type="text"
                className="form-control"
                id="nombre"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Contraseña
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {!isLogin && (
            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label">
                Confirmar Contraseña
              </label>
              <input
                type="password"
                className="form-control"
                id="confirmPassword"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100 mb-3">
            {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </button>
        </form>

        <div className="text-center">
          <p className="text-muted small mb-0">
            {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
            <button
              type="button"
              className="btn btn-link btn-sm p-0"
              onClick={toggleMode}
            >
              {isLogin ? 'Regístrate aquí' : 'Inicia sesión aquí'}
            </button>
          </p>
        </div>
      </div>
    </>
  );
};

export default AuthModal;
