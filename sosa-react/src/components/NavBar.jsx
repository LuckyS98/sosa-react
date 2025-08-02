import CartWidget from "./CartWidget";
import Button from "./button";

function NavBar() {
 return ( 
    <nav className="navbar">
        <div className="navbar">
            <a href="/">lucky´s empanadas  </a>
            <span className="navbar-logo">🥟</span>
            <Button/>  
        </div>
        <ul className="navbar-menu">
            <li><a href="/">Inicio</a></li>
            <li><a href="/productos">Productos</a></li>
            <li><a href="/contacto">Contacto</a></li>
        </ul>
        <CartWidget/>
    </nav>
  );    
}
export default NavBar;