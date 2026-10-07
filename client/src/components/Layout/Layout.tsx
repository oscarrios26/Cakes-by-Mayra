import Footer from "../Footer/Footer"
import Nav from "../Nav/Nav"

export default function Layout({children}) {
  return (
    <div >
      <Nav />
      <div>{children}</div>
      <Footer/>
    </div>
  )
}
