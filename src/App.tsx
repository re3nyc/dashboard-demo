import { } from 'react'

import "./iconStyles.css"
import "./index.css"

import ModuleContainer from "./ModuleContainer.tsx"
import Header from './Header.tsx'
import Popup from './Popup.tsx'

function App() {
  return (
    <>
      <Popup />
      <Header />
      <ModuleContainer />
    </>
  )
}

export default App