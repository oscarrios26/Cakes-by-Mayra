import Layout from "../../components/Layout/Layout"
import "./Home.css"

export default function Home() {
  const s3Url = process.env.REACT_APP_WS_PREFIX
  const logoUrl = process.env.REACT_APP_LOGO
  return (
    <Layout>
      <div className="home-container">
        <img src={`${s3Url}/${logoUrl}`} className="logo" alt="logo" />
        <div className="greeting-div">
        <span className="greeting-text">
          Thanks for visiting Cakes by Mayra, home bakery located in Arlington, TX where you can order custom cookies and cakes.
        </span>
          <hr />
          </div>
        <div className="home-pics-div">
          <div className="home-child-div">
          <img src={`${s3Url}/18B13A33-000D-4EEE-A877-5168FBC1B17B.jpg`} alt="" className="home-pics"/>
          <img src={`${s3Url}/F7EADB62-0C9A-44C2-A50F-AD884307193D.jpg`} alt="" className="home-pics"/>
          </div>
          <div className="home-child-div">
          <img src={`${s3Url}/9B09C02D-B2C4-49A4-8686-5266F2C52F00.jpg`} alt="" className="home-pics"/>
          <img src={`${s3Url}/E5CEA845-71ED-4240-9DFB-A876F5F8DF05.jpg`} alt="" className="home-pics"/>
        </div>
          <div className="home-child-div">
          <img src={`${s3Url}/9B09C02D-B2C4-49A4-8686-5266F2C52F00.jpg`} alt="" className="home-pics"/>
          <img src={`${s3Url}/E5CEA845-71ED-4240-9DFB-A876F5F8DF05.jpg`} alt="" className="home-pics"/>
        </div>
        </div>
      </div>
    </Layout>
  )
}
