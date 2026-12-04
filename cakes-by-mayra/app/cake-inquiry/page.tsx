"use client";
import styles from "./cake-form.module.css";
import { useState, useRef } from "react";
import { GoFileSubmodule } from "react-icons/go";
import { TailSpin } from "react-loader-spinner";
import { uploadToS3 } from "../actions"
import { sentNotification } from "@/lib/sendAdminSms";

interface Inquiry {
  name: string;
  email: string;
  phone_number: string;
  servings: string;
  date_needed: string;
  cake_finish: string;
  delivery_method: string;
  address: string;
  s3: string[]
}

const initialInquiry: Inquiry = {
  name: "",
  email: "",
  phone_number: "",
  servings: "",
  date_needed: "",
  cake_finish: "",
  delivery_method: "",
  address: "",
  s3: []
};

export default function CakeForm() {
  const [loading, setLoading] = useState<boolean>(false);
  const [formMsg, setFormMsg] = useState<string>("");
  const [inquiry, setInquiry] = useState<Inquiry>(initialInquiry);
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInquiry({ ...inquiry, [e.target.name]: e.target.value });
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setFiles([...files, ...Array.from(e.target.files)]);
  };

  const isSubmittingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    setIsSubmitted(false);
    setIsError(false);
    setLoading(true);

    try {
      let fileNames: string[] = [];

      if (files.length > 0) {
        const uploadPromises = files.map(async (file) => {
          const randomStr = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
          const fileKey = `cakes/${inquiry.email}/${randomStr}/${new Date().toISOString()}`;

          const fileData = new FormData();
          fileData.append("file", file);
          fileData.append("fileKey", fileKey);

          return await uploadToS3(fileData);
        });

        fileNames = await Promise.all(uploadPromises);
      }

      const response = await fetch("/api/cake-clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...inquiry, s3: fileNames }),
      });

      if (!response.ok) throw new Error("Network submission response failed");

      await sentNotification("Cake", { ...inquiry, s3: fileNames });



      setIsSubmitted(true);
      setFormMsg("*Inquiry Submitted. Please allow 24-48 hours for response.*");
      setInquiry(initialInquiry);
      setFiles([]);
    } catch (error) {
      setIsError(true);
      setFormMsg("*Servers temporary down. Please try again later.*");
    } finally {
      isSubmittingRef.current = false;
      setLoading(false);
    }
  };


  return (
    <div className={styles["form-container"]}>
      <form className={styles["form"]} onSubmit={handleSubmit}>
        <h1>CAKE ORDER INQUIRY FORM</h1>
        <p className={styles["intro-text"]}>
          Thank you for your interest! Please review all information provided below and feel free to contact Mayra directly through email cakesbymayra@gmail.com or through direct message @ 6827011376 if you have any questions or concerns.
        </p>
        <p className={styles["intro-text"]}>After submitting your inquiry please allow 24 to 48 hours for a follow up.</p>
        <p className={styles["intro-text"]}>All orders must be picked up in Arlington, Texas 76010. Delivery may be available, depending on availability.</p>
        <p className={styles["intro-text"]}>A 25% deposit is required to place your order. The remaining amount is due at the time of pick up. Deposit is non refundable in case of cancellation.</p>

        <hr className={styles["form-divider"]} />

        <div className={styles["user-data"]}>
          <label htmlFor="name">Name*</label>
          <input type="text" className={styles["text"]} id="name" value={inquiry.name} name="name" required onChange={handleChange} />

          <label htmlFor="email">Email*</label>
          <input type="email" className={styles["text"]} id="email" required value={inquiry.email} name="email" onChange={handleChange} />

          <label htmlFor="number">Phone Number*</label>
          <input type="text" className={styles["text"]} id="number" required value={inquiry.phone_number} name="phone_number" onChange={handleChange} />

          <label htmlFor="servings">Amount of servings*</label>
          <input type="number" className={styles["text"]} id="servings" name="servings" min="1" max="300" value={inquiry.servings} required onChange={handleChange} />

          <label htmlFor="date">Date needed*</label>
          <input type="date" className={styles["text"]} id="date" required name="date_needed" value={inquiry.date_needed} onChange={handleChange} />

          <fieldset className={styles["form-fieldset"]}>
            <legend>Cake finish*</legend>
            <div className={styles["radio-row"]}>
              <input type="radio" id="butter-cream" name="cake_finish" value="Butter Cream" checked={inquiry.cake_finish === "Butter Cream"} onChange={handleChange} required />
              <label htmlFor="butter-cream">Butter Cream</label>
            </div>
            <div className={styles["radio-row"]}>
              <input type="radio" id="whipe-cream" name="cake_finish" value="Whipped Cream" checked={inquiry.cake_finish === "Whipped Cream"} onChange={handleChange} required />
              <label htmlFor="whipe-cream">Whipped Cream</label>
            </div>
            <div className={styles["radio-row"]}>
              <input type="radio" id="fondant" name="cake_finish" value="Fondant" checked={inquiry.cake_finish === "Fondant"} onChange={handleChange} required />
              <label htmlFor="fondant">Fondant</label>
            </div>
            <div className={styles["radio-row"]}>
              <input type="radio" id="unsure" name="cake_finish" value="Unsure/Multiple" checked={inquiry.cake_finish === "Unsure/Multiple"} onChange={handleChange} required />
              <label htmlFor="unsure">Unsure/Multiple</label>
            </div>
          </fieldset>

          <fieldset className={styles["form-fieldset"]}>
            <legend>Will you be picking up your order or would you like delivery?*</legend>
            <div className={styles["radio-row"]}>
              <input type="radio" id="pickup" name="delivery_method" value="Pick Up" checked={inquiry.delivery_method === "Pick Up"} onChange={handleChange} />
              <label htmlFor="pickup">Pick Up</label>
            </div>
            <div className={styles["radio-row"]}>
              <input type="radio" id="delivery" name="delivery_method" value="Delivery" checked={inquiry.delivery_method === "Delivery"} onChange={handleChange} />
              <label htmlFor="delivery">Delivery</label>
              {inquiry.delivery_method === "Delivery" && (
                <input
                  type="text"
                  placeholder="Enter address"
                  name="address"
                  value={inquiry.address}
                  onChange={handleChange}
                  className={styles["address-text"]}
                  id="address-input"
                  required
                />
              )}
            </div>
          </fieldset>

          <div className={styles["files"]}>
            <p className={styles["file-text"]}>Design* (please include pictures for reference)</p>
            <div className={styles["file-flexdiv"]}>
              <label htmlFor="file" className={styles["file-upload-trigger"]}>
                <GoFileSubmodule className={styles["file-label"]} />
              </label>
              <div className={styles["file-list"]}>
                {files.map((file, idx) => (
                  <ul key={idx}>
                    <li>{file.name}</li>
                  </ul>
                ))}
              </div>
              <input type="file" multiple name="files" accept="image/*" onChange={handleFile} id="file" className={styles["hidden-file-input"]} />
            </div>
            <small className={styles["file-help-text"]}>If your picture file sizes are too big, email the pictures to cakesbymayra@gmail.com</small>
          </div>

          {formMsg && (
            <div className={`${styles["form-message"]} ${isError ? styles["error-msg"] : styles["success-msg"]}`}>
              <p>{formMsg}</p>
            </div>
          )}

          {loading ? (
            <div className={styles["spinner-div"]}>
              <TailSpin color="rgb(244, 169, 203)" radius="8px" width="70px" />
            </div>
          ) : (
            <div className={styles["submit-section"]}>
              {!isSubmitted && (
                <button type="submit" disabled={loading} className={styles["submit-btn"]}>
                  {loading ? "Submitting..." : "Submit Inquiry"}
                </button>
              )}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
