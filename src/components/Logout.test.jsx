import React, { useContext, useEffect } from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Context, ContextProvider } from '../../src/context'
import Header from './Header'

// helper qui met l'utilisateur connecté au montage
function LoginSetter() {
  const { dispatch } = useContext(Context)
  useEffect(() => {
    dispatch({ type: 'setUser', payload: { name: 'MONLOGIN' } })
  }, [dispatch])
  return null
}

test('le bouton Déconnexion disparaît après clic', async () => {
  render(
    <MemoryRouter>
      <ContextProvider>
        <LoginSetter />
        <Header />
      </ContextProvider>
    </MemoryRouter>
  )

  // s'assurer que l'état connecté est appliqué
  expect(await screen.findByText(/Bienvenue MONLOGIN/i)).toBeInTheDocument()
  const btn = screen.getByText('Déconnexion')
  expect(btn).toBeInTheDocument()

  // cliquer sur Déconnexion -> le reducer 'logout' doit vider user
  fireEvent.click(btn)

  // attendre la mise à jour de l'UI : le bouton ne doit plus exister
  await waitFor(() => {
    expect(screen.queryByText('Déconnexion')).not.toBeInTheDocument()
  })
})