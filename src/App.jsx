import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Work from './pages/Work'
import Contact from './pages/Contact'
import Footer from './pages/Footer'

// const routes = (
//   <Router>
//     <Routes>
//       <Route path='/' exact element={<Home/>} />
//       <Route path='/services' exact element={<Services/>} />
//       <Route path='/work' exact element={<Work/>} />
//       <Route path='/contact' exact element={<Contact/>} />
//     </Routes>
//   </Router>
// )


function App() {
  return (
    <>
      <div>
          {/* <h1>{routes}</h1>
           */}
           <Home />
           <Services />
           <Work />
           <About />
           <Contact />
           <Footer />

      </div>
    </>
  )
}

export default App
