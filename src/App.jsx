import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Layout from './Components/Layout'
import Homepage from './Pages/Homepage'
import CreateBlog from './Pages/CreateBlog'
import ViewBlog from './Pages/ViewBlog'
import EditBlog from './Pages/EditBlog'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/create-blog" element={<CreateBlog />} />
            <Route path="/view-blog" element={<ViewBlog />} />
            <Route path="/edit-blog" element={<EditBlog />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
