import { Routes, Route } from "react-router-dom";
import './styles/App.css'
import Home from './pages/Home';
import DetailPage from './pages/DetailPage';
{/*import Header from './components/Header';*/}

function App() {

  return (
    <>
        {/*<Header />*/}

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
