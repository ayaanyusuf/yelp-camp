import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Campgrounds from './campgrounds';
import Details from './details';
import Navbar from './partials/Navbar';
import Addcamps from './Addcamps';
import Footer from './partials/Footer';
import UpdateCamp from './UpdateCamp';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="flex grow flex-col h-fit">
        <Routes>
          <Route path="/" element={<Campgrounds />} />
          <Route path="/add-camps" element={<Addcamps />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/details/:id/edit" element={<UpdateCamp />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
