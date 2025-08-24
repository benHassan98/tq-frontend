import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Example from './App.flightReviews'
import KombaiWrapper from './KombaiWrapper'
import ErrorBoundary from '@kombai/react-error-boundary'
import './index.css'
import { UserContextProvider } from './src/components/context/UserContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <KombaiWrapper>
        <UserContextProvider>
          <Example />
        </UserContextProvider>
      </KombaiWrapper>
    </ErrorBoundary>
  </StrictMode>,
)
