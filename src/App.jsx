import Navbar from "./components/Navbar/Navbar"
import Main from "./components/Main/Main"
import Footer from "./components/Footer/Footer"

function App() {
  return (
    <>
      <Navbar
        titulo="Chiki Budines"
        links={["Inicio", "Productos", "Contacto"]}
      />
      <Main
        titulo="Bienvenido a Chiki Budines"
        descripcion="Conoce nuestros deliciosos budines."
        items={["Budin de limon", "Budin Marmolado", "Budin de naranja"]}
      />
      <Footer
        texto="Derechos reservados"
        anio={2026}
      />
    </>

  )
}

export default App
