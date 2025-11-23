import React, { useCallback, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Context } from '../context';

export default function Logout() {
  const { context, dispatch } = useContext(Context); // récupère theme aussi
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    localStorage.removeItem('user');
    dispatch({ type: 'logout' });
    navigate('/');
  }, [dispatch, navigate]);

  // classe en fonction du thème
  const btnClass = `btn ${context.theme === 'light' ? 'btn-outline-light' : 'btn-outline-dark'}`;

  return (
    <button type='button' className={btnClass} onClick={handleLogout}>
      Déconnexion
    </button>
  );
}