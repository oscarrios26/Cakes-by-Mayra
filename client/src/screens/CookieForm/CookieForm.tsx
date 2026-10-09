import "./CookieForm.css"
import { useState } from "react"
import { createCookieClient } from "../../services/clients";
import { errorLog } from "../../services/apiConfig";
import { GoFileSubmodule } from "react-icons/go";
import { TailSpin } from "react-loader-spinner";
import Layout from "../../components/Layout/Layout"
import randomstring from "randomstring";
import AWS from 'aws-sdk'

const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY || '',
  region: process.env.REACT_APP_REGION || ''
});

interface Inquiry {
  name: string;
  email: string;
  phone_number: string;
  servings: string;
  count: string;
  date_needed: string;
  cake_finish: string;
  delivery_method: string;
  address: string;
  s3: string[];
}

const initialInquiry: Inquiry = {
  name: '',
  email: '',
  phone_number: '',
  servings: '',
  count: '',
  date_needed: '',
  cake_finish: '',
  delivery_method: '',
  address: '',
  s3: []
};

export default function CookieForm() {
  const [loading, setLoading] = useState<boolean>(false);
  const [formMsg, setFormMsg] = useState<string>("");
  const [files, setFiles] = useState<File[]>([])
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [inquiry, setInquiry] = useState<Inquiry>(initialInquiry);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInquiry({
      ...inquiry,
      [e.target.name]: e.target.value
    })
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const allFiles: File[] = Array.from(e.target.files);
    setFiles([...files, ...allFiles])
  }

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitted(false);
    setIsError(false);
    try {
      setLoading(true);
      const uploadPromises = files.map(async (file) => {
        const today = new Date();
        const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
        const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
        const dateTime = date + "-" + time;
        const randomStr = randomstring.generate(20);
        const fileKey = `${inquiry.email}/${randomStr}/${dateTime}`;
        const params = {
          Bucket: process.env.REACT_APP_COOKIE_FORM || '',
          Key: fileKey,
          Body: file
        };
        await s3.upload(params).promise();
        return fileKey;
      });
      const fileName = await Promise.all(uploadPromises);
      const userData: Inquiry = { ...inquiry, s3: fileName };
      await createCookieClient(userData)
      setInquiry(initialInquiry)
      setFormMsg('*Inquiry Submitted. Please allow 24-48 hours for response.*')
      setIsSubmitted(true)
    } catch (error: unknown) {
      setInquiry(initialInquiry)
      setFormMsg('*Servers temporary down. Please try again later.*')
      setIsError(true)
      await errorLog({ error_message: `An error occurred handleSubmit CookieForm.tsx: ${error instanceof Error ? error.message : 'Unknown error'}` });
    } finally {
      setLoading(false);
      setFiles([])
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
          <input type="text" className="text" id="name" value={inquiry.name} name="name" required onChange={handleChange} />
          <label htmlFor="email">Email*</label>
          <input type="email" className="text" id="email" required value={inquiry.email} name="email" onChange={handleChange} />
          <label htmlFor="number">Phone Number*</label>
          <input type="text" className="text" id="number" required value={inquiry.phone_number} name="phone_number" onChange={handleChange} />
          <fieldset>
            <legend>Amount of cookies* (minimun 1 dozed)</legend>
            <div>
              <input type="radio" id="1dozed" name="servings" value="1-dozen" checked={inquiry.servings === "1-dozen"} onChange={handleChange} required />
              <label htmlFor="1dozed">1 dozen</label>
            </div>
            <div>
              <input type="radio" id="2dozed" name="servings" value="2-dozen" checked={inquiry.servings === "2-dozen"} onChange={handleChange} required />
              <label htmlFor="2dozed">2 dozen</label>
            </div>
            <div>
              <input type="radio" id="custom-amount" name="servings" value="custom-amount" checked={inquiry.servings === "custom-amount"} onChange={handleChange} required />
              <label htmlFor="custom-amount">Dozen amount</label>
              <input type="text" className="amount-text" name="count" value={inquiry.count} onChange={handleChange} />
            </div>
          </fieldset>
          <label htmlFor="date">Date needed*</label>
          <input type="date" id="date" required name="date_needed" value={inquiry.date_needed} onChange={handleChange} />
          <fieldset>
            <legend>Will you be picking up your order or would you like delivery?*</legend>
            <div>
              <input type="radio" id="pickup" name="delivery_method" value="Pick Up" checked={inquiry.delivery_method === "Pick Up"} onChange={handleChange} required />
              <label htmlFor="pickup">Pick Up</label>
            </div>
            <div>
              <input type="radio" id="delivery" name="delivery_method" value="Delivery" checked={inquiry.delivery_method === "Delivery"} onChange={handleChange} required />
              <label htmlFor="delivery">Delivery</label>
              {inquiry.delivery_method === "Delivery" && (
                <input
                  type="text"
                  placeholder="Enter address"
                  name="address"
                  value={inquiry.address}
                  onChange={handleChange}
                  className="address-text"
                  id="address-input"
                  required
                />
              )}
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
          {loading ? (
            <div className="spinner-div">
              <TailSpin color="red" radius="8px" width="70px" />
            </div>
          ) : (
            <div className="submit-section">
              {/* 1. BUTTON IS NOW DIRECTLY STYLED AND PERFECTLY CENTERED */}
              {!isSubmitted && (
                <button type="submit" className="submit-btn">
                  Submit
                </button>
              )}

              {/* 2. MODERNIZED VISUAL CHECKMARK CORRECTIONS */}
              {isSubmitted && (
                <div className="form-message success flex-msg">
                  <i className="fa fa-check-circle fa-check-accent"></i>
                  <div className="form-msg">
                    <p className="form-success-msg">Thanks for submitting the form!</p>
                    <p className="form-success-resp">{formMsg}</p>
                  </div>
                </div>
              )}

              {/* 3. ERROR FALLBACK HANDLING */}
              {isError && (
                <div className="form-message error">
                  <p>{formMsg}</p>
                </div>
              )}
            </div>
          )}

        </div>
      </form>
    </Layout>
  )
}
