import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from "./Header";
import Sidebar from "./Sidebar";
import Main from "./Maain";
import Footer from "./Footer";
function App() {
  

  return (
    <>
      <div>
      <Header title="My Portfolio" />
      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <Main />
          </div>
        </div>
      </div>
      <Footer />
    </div>
    </>
  )
}

export default App
