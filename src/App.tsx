import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Portfolio from "./Portfolio";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-[100vh] min-w-[100vw] flex bg-gray-50">
        <header className="bg-white shadow">
          <div className="container mx-auto p-4 flex justify-between items-center">
            <div className="py-2 px-4 gap-4">
              <Link
                to="/"
                className="text-3xl font-bold text-black  py-4 font-serif"
              >
                {" "}
                CaptialMind{" "}
              </Link>
              <nav className="text-xl mt-10">
                <ul className="list-none">
                  <li className="py-4">
                    <Link to="/">Home</Link>
                  </li>
                  <li className="py-4">
                    <Link to="/portfolio">Portfolio</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </header>

        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
