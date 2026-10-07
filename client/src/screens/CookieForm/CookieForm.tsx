import "./CookieForm.css"
import { useRef } from 'react';
import { useState } from "react"
import { createCookieClient } from "../../services/clients";
import { errorLog } from "../../services/apiConfig";
import { GoFileSubmodule } from "react-icons/go";
import { TailSpin } from "react-loader-spinner";
import Layout from "../../components/Layout/Layout"
import randomstring from "randomstring";
import AWS from 'aws-sdk'

export default function CookieForm() {
  const inputRef = useRef(null)
  const s3 = new AWS.S3({
    accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
    secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
    region: process.env.REACT_APP_REGION
  });

  const [loading, setLoading] = useState(false);
  const [formMsg, setFormMsg] = useState("")
  const [files, setFiles] = useState([])
  const [submitMsg, setSubmitMsg] = useState({})
  const [submitBtn, setSubmitBtn] = useState({})
  const [errorMsg, setErrorMsg] = useState({})
  const [inquiry, setInquiry] = useState({
    name: '',
    email: '',
    phone_number: '',
    servings: '',
    count: '',
    date_needed: '',
    delivery_method: '',
    address: '',
    s3: ''
  })

  const handleChange = (e) => {
    const attri = document.querySelector('.address-text')
    const textCount = document.querySelector('.amount-text')
    if (e.target.value === "Pick Up") {
      attri.removeAttribute("required")
      const text = inputRef.current
      text.value = ''
    }
    if (e.target.value === "Delivery") {
      attri.setAttribute("required", true)
    }
    if (e.target.value === 'custom-amount') {
      textCount.setAttribute("required", true)
    }
    if (e.target.value === '1-dozen') {
      textCount.removeAttribute("required")
    }
    if (e.target.value === '2-dozen') {
      textCount.removeAttribute("required")
    }
    setInquiry({
      ...inquiry,
      [e.target.name]: e.target.value
    })
  }

  const handleFile = (e) => {
    const allFiles = [].concat(...e.target.files)
    setFiles([...files, ...allFiles])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const fileName = []
    try {
      setLoading(true);
      files.forEach(async (file) => {
        const today = new Date();
        const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
        const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
        const dateTime = date + "-" + time;
        const randomStr = randomstring.generate(20);
        fileName.push(`${inquiry.email}/${randomStr}/${dateTime}`)
        const params = {
          Bucket: 'cakes-by-mayra-clients/cookies',
          Key: `${inquiry.email}/${randomStr}/${dateTime}`,
          Body: file
        };
        await s3.upload(params, async function (error, data) {
          if (error) {
            await errorLog({ error_message: `An error occurred: ${error.message}`, name: inquiry.name, email: inquiry.email });
          }
        }).promise()
      })
      const userData = {
        name: inquiry.name,
        email: inquiry.email,
        phone_number: inquiry.phone_number,
        servings: inquiry.servings,
        count: inquiry.count,
        date_needed: inquiry.date_needed,
        delivery_method: inquiry.delivery_method,
        address: inquiry.address,
        s3: fileName
      }
      await createCookieClient(userData)
      setInquiry({
        name: '',
        email: '',
        phone_number: '',
        servings: '',
        count: '',
        date_needed: '',
        delivery_method: '',
        address: '',
        s3: ''
      })
      setFiles([])
      const radioInput = document.getElementsByTagName('input')
      for (let i = 0; i < radioInput.length; i++) {
        if (radioInput[i].attributes[0].nodeValue === "radio") {
          radioInput[i].checked = false
        }
      }
      setFormMsg('*Inquiry Submitted. Please allow 24-48 hours for responce.*')
      setLoading(false);
      setSubmitBtn({ display: 'none' })
      setSubmitMsg({ display: 'flex' })
    } catch (error) {
      setInquiry({
        name: '',
        email: '',
        phone_number: '',
        servings: '',
        count: '',
        date_needed: '',
        delivery_method: '',
        address: '',
        s3: ''
      })
      setFiles([])
      const radioInput = document.getElementsByTagName('input')
      for (let i = 0; i < radioInput.length; i++) {
        if (radioInput[i].attributes[0].nodeValue === "radio") {
          radioInput[i].checked = false
        }
      }
      setFormMsg('*Servers temporary down. Please try again later.*')
      setLoading(false);
      setSubmitBtn({ display: 'none' })
      setErrorMsg({ display: 'flex' })
      await errorLog({ error_message: `An error occurred: ${error.message}`, name: inquiry.name, email: inquiry.email });
    }
  }

  return (
    <Layout>
      <form action="POST" className="cookie-form" onSubmit={handleSubmit}>
        <h1>COOKIE ORDER INQUIRY FORM</h1>
        <span>
          Thank you for your interest! Please review all information provided below and feel free to contact Mayra directly through email cakesbymayra@gmail.com or through direct message @ 6827011376 if you have any questions or concerns.
        </span>
        <span>After submitting your inquiry please allow 24 to 48 hours for a follow up. </span>
        <span>All orders must be picked up in Arlington, Texas 76010. Delivery may be available, depending on availability.</span>
        <span>A 25% deposit is required to place your order. The remaining amount is due at the time of pick up. Deposit is non refundable in case of cancellation.</span>
        <div className="user-data">
          <label htmlFor="name">Name*</label>
          <input type="text" autocomplete="off" className="text" id="name" value={inquiry.name} name="name" required onChange={handleChange} />
          <label htmlFor="email">Email*</label>
          <input type="email" autocomplete="off" className="text" id="email" required value={inquiry.email} name="email" onChange={handleChange} />
          <label htmlFor="number">Phone Number*</label>
          <input type="text" autocomplete="off" className="text" id="number" required value={inquiry.phone_number} name="phone_number" onChange={handleChange} />
          <fieldset>
            <legend>Amount of cookies* (minimun 1 dozed)</legend>
            <div>
              <input type="radio" id="1dozed" name="servings" value="1-dozen" onChange={handleChange} required />
              <label htmlFor="1dozed">1 dozen</label>
            </div>
            <div>
              <input type="radio" id="2dozed" name="servings" value="2-dozen" onChange={handleChange} required />
              <label htmlFor="2dozed">2 dozen</label>
            </div>
            <div>
              <input type="radio" id="custom-amount" name="servings" value="custom-amount" onChange={handleChange} required />
              <label htmlFor="custom-amount">Dozen amount</label>
              <input type="text" autocomplete="off" className="amount-text" name="count" value={inquiry.count} onChange={handleChange} />
            </div>
          </fieldset>
          <label htmlFor="date">Date needed*</label>
          <input type="date" id="date" required name="date_needed" value={inquiry.date_needed} onChange={handleChange} />
          <fieldset>
            <legend>Will you be picking up your order or would you like delivery?*</legend>
            <div>
              <input type="radio" id="pickup" name="delivery_method" value="Pick Up" onChange={handleChange} required />
              <label htmlFor="pickup">Pick Up</label>
            </div>
            <div>
              <input type="radio" id="delivery" name="delivery_method" value="Delivery" onChange={handleChange} required />
              <label htmlFor="delivery">Delivery</label>
              <input type="text" autocomplete="off" placeholder="address" name="address" value={inquiry.address} ref={inputRef} onChange={handleChange} className="address-text" />
            </div>
          </fieldset>
          <div className="files">
            <p className="file-text"> Design* (please include pictures for reference)</p>
            <div className="file-flexdiv">
              <label htmlFor="file"><GoFileSubmodule className="file-label" /></label>
              <div className="file-list">
                {
                  files.map(file => (
                    <ul>
                      <li>{file.name}</li>
                    </ul>

                  ))
                }
              </div>
              <input type="file" multiple name="files" accept="image/*" onChange={handleFile} id="file" />
            </div>
            <small>If your picture file sizes are too big, email the pictures to cakesbymayra@gmail.com</small>
          </div>
          {
            loading ? (
              <div className="spinner-div">
                <TailSpin color="red" radius={"8px"} width={"70px"} />
              </div>
            ) :
              <>
                <div className="submit-btn" style={submitBtn}>
                  <button className="btn">Submit</button>
                </div>
                <div className="check-mark" style={submitMsg}>
                  <div><i class="fa fa-check-circle"></i></div>
                  <div className="form-msg">
                    <p className="form-success-msg">Thanks for submitting the form!</p>
                    <p className="form-success-resp">{formMsg}</p>
                  </div>
                </div>
                <div style={errorMsg} className="error-msg"><p>{formMsg}</p></div>
              </>
          }
        </div>
      </form>
    </Layout>
  )
}
