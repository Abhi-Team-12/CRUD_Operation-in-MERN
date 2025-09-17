import React from 'react';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/User.jsx';
import CreateUser from './pages/CreateUsers.jsx';
import Update from './pages/Update.jsx';

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/create' element={<CreateUser />} />
          <Route path='/update/:id' element={<Update />} />
        </Routes>
      </Router>
    </div>
  )
}
export default App
