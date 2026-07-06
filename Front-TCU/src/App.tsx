import { Route, BrowserRouter as Router, Routes } from "react-router"
import { ScrollToTop } from "./layouts/Dashboard/utils/ScrollToTop"
import AppLayout from "./layouts/Dashboard/components/AppLayout"
import Inicio from "./modules/Inicio/Inicio"
import Prueba from "./modules/Inicio/Prueba"



function App() {

  return (
    <>
    <Router>
      <ScrollToTop />
      <Routes > 
        <Route element={<AppLayout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/prueba" element={<Prueba />} />
        </Route>

      </Routes>

    </Router>

    </>
  )
}

export default App
