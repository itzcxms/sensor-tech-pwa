import { Routes, Route } from "react-router-dom";
import './styles/App.css'
import Home from './pages/Home';
import DetailPage from './pages/DetailPage';
import Header from './components/Header';

/**
 * Composant principal de l'application.
 * Gère la structure globale (Header, main) et le routage des pages.
 * @returns {JSX.Element} Le composant App.
 */
function App() {

    return (
        <>
            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<Home />}/>
                    <Route path="/sonde/:id" element={<DetailPage type={"sonde"} />}/>
                    <Route path="/toilette/:id" element={<DetailPage type={"toilette"} />}/>
                </Routes>
            </main>
        </>
    )
}

export default App