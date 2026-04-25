import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TerraApp } from './TerraApp'

import './index.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TerraApp />
  </StrictMode>,
)
