import { Route, Routes, useLocation } from 'react-router-dom'
import Gallery from './pages/Gallery'
import ImgDetails from './pages/ImgDetails'

function App() {

const location = useLocation()

// recupearando o valor do location que vem da galerry
const paginaAnterior = location.state?.paginaAnterior;

  return (
    <>
    <Routes location={paginaAnterior || location}>
      <Route path='/' element={<Gallery/>}></Route>
      <Route path='image/:id' element={<ImgDetails/>}></Route>
    </Routes>

    {paginaAnterior && (
      <Routes>
        <Route path='image/:id' element={<ImgDetails/>}></Route>
      </Routes>
    )}
    </>
)}

export default App