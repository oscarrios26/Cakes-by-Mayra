"use client";
import styles from "./cookie-form.module.css";
import { useState, useRef } from "react";
import { GoFileSubmodule } from "react-icons/go";
import { TailSpin } from "react-loader-spinner";
import { uploadToS3 } from "@/app/actions";
import { sentNotification } from "@/lib/sendAdminSms";

interface Inquiry {
  name: string;
  email: string;
  phone_number: string;
  servings: string;
  count: string;
  date_needed: string;
  delivery_method: string;
  address: string;
  s3: string[];
}

const initialInquiry: Inquiry = {
  name: "",
  email: "",
  phone_number: "",
  servings: "",
  count: "",
  date_needed: "",
  delivery_method: "",
  address: "",
  s3: [],
};

export default function CookieForm() {
  const [loading, setLoading] = useState<boolean>(false);
  const [formMsg, setFormMsg] = useState<string>("");
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [inquiry, setInquiry] = useState<Inquiry>(initialInquiry);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInquiry((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "delivery_method" && value === "Pick Up" ? { address: "" } : {}),
      ...(name === "servings" && value !== "custom-amount" ? { count: "" } : {}),
    }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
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
          const fileKey = `cookies/${inquiry.email}/${randomStr}/${new Date().toISOString()}`;

          const fileData = new FormData();
          fileData.append("file", file);
          fileData.append("fileKey", fileKey);

          return await uploadToS3(fileData);
        });

        fileNames = await Promise.all(uploadPromises);
      }

      const response = await fetch("/api/cookie-clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...inquiry, s3: fileNames }),
      });

      await sentNotification("Cookie", { ...inquiry, s3: fileNames });


      if (!response.ok) throw new Error("Network submission response failed");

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
        <h1>COOKIE ORDER INQUIRY FORM</h1>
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

          <fieldset className={styles["form-fieldset"]}>
            <legend>Amount of cookies* (minimum 1 dozen)</legend>
            <div className={styles["radio-row"]}>
              <input type="radio" id="1dozed" name="servings" value="1-dozen" checked={inquiry.servings === "1-dozen"} onChange={handleChange} required />
              <label htmlFor="1dozed">1 dozen</label>
            </div>
            <div className={styles["radio-row"]}>
              <input type="radio" id="2dozed" name="servings" value="2-dozen" checked={inquiry.servings === "2-dozen"} onChange={handleChange} required />
              <label htmlFor="2dozed">2 dozen</label>
            </div>
            <div className={styles["radio-row"]}>
              <input type="radio" id="custom-amount" name="servings" value="custom-amount" checked={inquiry.servings === "custom-amount"} onChange={handleChange} required />
              <label htmlFor="custom-amount">Dozen amount</label>
              <input
                type="text"
                className={styles["amount-text"]}
                name="count"
                value={inquiry.count}
                onChange={handleChange}
                required={inquiry.servings === "custom-amount"}
              />
            </div>
          </fieldset>

          <label htmlFor="date">Date needed*</label>
          <input type="date" className={styles["text"]} id="date" required name="date_needed" value={inquiry.date_needed} onChange={handleChange} />

          <fieldset className={styles["form-fieldset"]}>
            <legend>Will you be picking up your order or would you like delivery?*</legend>
            <div className={styles["radio-row"]}>
              <input type="radio" id="pickup" name="delivery_method" value="Pick Up" checked={inquiry.delivery_method === "Pick Up"} onChange={handleChange} required />
              <label htmlFor="pickup">Pick Up</label>
            </div>
            <div className={styles["radio-row"]}>
              <input type="radio" id="delivery" name="delivery_method" value="Delivery" checked={inquiry.delivery_method === "Delivery"} onChange={handleChange} required />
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
                <button type="submit" className={styles["submit-btn"]} disabled={loading}>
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
