import {
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Produto from "./pages/Produto";
import AreaVIP from "./pages/AreaVIP";
import NotFound from "./pages/NotFound";

import RotaProtegida from "./components/auth/RotaProtegida";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/produto/:id"
        element={<Produto />}
      />

      <Route
        path="/area-vip"
        element={
          <RotaProtegida>
            <AreaVIP />
          </RotaProtegida>
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}