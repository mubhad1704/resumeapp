// import Button from '@mui/material/Button';
// import { DiApple } from "react-icons/di";
import './App.css'
import Header from './Components/Header';
import Footer from './Components/Footer';
import { Route, Routes } from 'react-router-dom';
import Landingpage from './Pages/Landingpage';
import ResumeGenerator from './Pages/ResumeGenerator';
import Forms from './Pages/Forms';
import History from './Pages/History';
import Pnf from './Pages/Pnf';

function App() {
  // third party api - mui(material ui),react icon, react router dom, sweetalert, html2canvas, jspdf

  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element =  {<Landingpage/>}/>
      <Route path='/resume-generator' element =  {<ResumeGenerator/>}/>
      <Route path='/form' element =  {<Forms/>}/>
      <Route path='/history' element =  {<History/>}/>
      <Route path='/*' element =  {<Pnf/>}/>

    </Routes>
    <main>
      
    </main>
    <Footer/>
    </>
  )
}

export default App
