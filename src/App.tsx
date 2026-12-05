import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { BookingPage } from './pages/BookingPage'
import { SimplePage } from './pages/SimplePage'
import { ServicesPage } from './pages/ServicesPage'
import { AuthPage } from './pages/AuthPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="bestill" element={<BookingPage />} />
        <Route path="logg-inn" element={<AuthPage mode="login" />} />
        <Route path="registrer" element={<AuthPage mode="signup" />} />
        <Route path="glemt-passord" element={<AuthPage mode="forgot" />} />
        <Route path="priser" element={<SimplePage title="Priser for parkering" />} />
        <Route path="tjenester" element={<ServicesPage />} />
        <Route path="langtidsparkering" element={<SimplePage title="Langtidsparkering" />} />
        <Route path="elbil-parkering" element={<SimplePage title="Parkering for elbil" />} />
        <Route path="bilpleie" element={<ServicesPage group="car-care" />} />
        <Route path="bilutleie" element={<SimplePage title="Bilutleie" />} />
        <Route path="bedriftsavtale" element={<SimplePage title="Bedriftsavtale" />} />
        <Route path="slik-fungerer-det" element={<SimplePage title="Slik fungerer det" />} />
        <Route path="faq" element={<SimplePage title="Ofte stilte spørsmål" />} />
        <Route path="vilkar" element={<SimplePage title="Vilkår og personvern" />} />
        <Route path="aktuelt" element={<SimplePage title="Aktuelt" />} />
        <Route path="kontakt" element={<SimplePage title="Kontakt oss" />} />
        <Route path="*" element={<SimplePage title="Siden finnes ikke" />} />
      </Route>
    </Routes>
  )
}
