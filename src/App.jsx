import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home.jsx'
import Details from './pages/Details.jsx'
import Favourites from './pages/Favourites.jsx'
import Navigation from './components/Navigation.jsx'
import './App.css'

function App() {
  

  return (
    <>
      <Navigation />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movie/:id' element={<Details />} />
        <Route path='/favorites' element={<Favourites />} />
      </Routes>
    </>
  )
}

export default App
