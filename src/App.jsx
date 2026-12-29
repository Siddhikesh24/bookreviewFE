import './App.css'
import CreateReview from './CreateReview'
import ViewReview from './ViewReview'
import Page404 from './Page404'
import NavBar from './NavBar'
import {BrowserRouter, Routes, Route} from "react-router-dom"
function App() {

  return (
    <>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path='/' element={<CreateReview/>} />
          <Route path='/viewreview' element={<ViewReview/>} />
          <Route path='*' element={<Page404/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
