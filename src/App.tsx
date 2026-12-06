
import { Route, Routes } from 'react-router-dom';
import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Login from './pages/Login/Login';
import Formulario from './pages/Formulario/Formulario';
import Email from './pages/email/Email';

export default function App() {
    return (
        <><Header />
          <Routes>

 <Route path="/Login" element={<Login />} />
 <Route path="/Formulario" element={<Formulario />} />
 <Route path="/Email" element={<Email />} />

 </Routes>
        <Footer /></>
    );
}