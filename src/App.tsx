import LinkAdd from "./components/LinkAdd"
import LinkEdit from "./components/LinkEdit"
import LinkAbout from "./components/LinkAbout"
import Link from "./components/Link"
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router"
import "./styles.css";
import "./NavBar.css";


function App() {
  return (
    <>
      <Router basename={import.meta.env.VITE_BASE_URL}>
        <nav className="main-menu">
          <ul>
            <li>
              <NavLink to="/linklist" end className={({ isActive }) => (isActive ? "active" : "")}>
                Links
              </NavLink>
            </li>
            <li>
              <NavLink to="/linkadd">Add</NavLink>
            </li>
            <li>
              <NavLink to="/linkabout">About </NavLink>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Link />}></Route>
          <Route path="/linklist" element={<Link />}></Route>
          <Route path="/linkadd" element={<LinkAdd />}></Route>
          <Route path="/linkedit/:id" element={<LinkEdit />}>
            {" "}
          </Route>
          <Route path="/linkabout" element={<LinkAbout />}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
