import {Routes, Route} from 'react-router-dom'
import WatchList from './pages/WatchList'
import Home from './pages/Home'
import Details from './pages/Details'


function App() {
  return (
    <>
      <div><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watchlist" element={<WatchList />} />
        <Route path="/movie/:id" element={<Details />} />
      </Routes></div>
      
    </>
      
    
  )
}

export default App
