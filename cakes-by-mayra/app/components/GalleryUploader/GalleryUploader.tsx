"use client";

import styles from "./GalleryUploader.module.css";
import { useEffect, useState, useCallback } from "react";
import { GoFileSubmodule } from "react-icons/go";
import {
    uploadAdminGalleryPicture,
    getAdminGalleryPictures,
    deleteAdminGalleryPicture,
} from "@/app/actions";

interface GalleryItem {
    Key: string;
    url: string;
}

export default function GalleryUploader() {
    const [category, setCategory] = useState<"home-pictures" | "cakes-pictures" | "cookies-pictures">("home-pictures");
    const [files, setFiles] = useState<File[]>([]);
    const [pictures, setPictures] = useState<GalleryItem[]>([]);
    const [loadingPics, setLoadingPics] = useState<boolean>(true);
    const [uploading, setUploading] = useState<boolean>(false);
    const [deletingKey, setDeletingKey] = useState<string | null>(null);
    const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

    const loadPictures = useCallback(async () => {
        setLoadingPics(true);
        try {
            const items = await getAdminGalleryPictures(category);
            setPictures(items);
        } catch {
            setStatusMsg({ type: "error", text: "Failed to load current gallery photos." });
        } finally {
            setLoadingPics(false);
        }
    }, [category]);

    useEffect(() => {
        loadPictures();
    }, [loadPictures]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        setFiles(Array.from(e.target.files));
        setStatusMsg(null);
    };

    const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (files.length === 0) return;

        setUploading(true);
        setStatusMsg(null);

        try {
            const formData = new FormData();
            formData.append("category", category);
            files.forEach((file) => formData.append("files", file));

            await uploadAdminGalleryPicture(formData);

            setFiles([]);
            setStatusMsg({
                type: "success",
                text: `Published ${files.length} photo(s) to the ${category} gallery!`,
            });
            await loadPictures();
        } catch {
            setStatusMsg({
                type: "error",
                text: "Failed to upload photos. Please try again.",
            });
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (key: string) => {
        if (!window.confirm("Delete this photo from the gallery permanently?")) return;

        setDeletingKey(key);
        setStatusMsg(null);

        try {
            await deleteAdminGalleryPicture(key);
            setPictures((prev) => prev.filter((item) => item.Key !== key));
            setStatusMsg({ type: "success", text: "Photo removed from gallery." });
        } catch {
            setStatusMsg({ type: "error", text: "Could not delete photo. Please try again." });
        } finally {
            setDeletingKey(null);
        }
    };

    return (
        <section className={styles.uploadCard}>
            <h2 className={styles.title}>MANAGE GALLERY PHOTOS</h2>
            <form onSubmit={handleUpload} className={styles.uploadForm}>
                <div className={styles.controlsRow}>
                    <select
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value as "home-pictures" | "cakes-pictures" | "cookies-pictures");
                            setStatusMsg(null);
                        }}
                        className={styles.selectInput}
                    >
                        <option value="home-pictures">Home Gallery</option>
                        <option value="cakes-pictures">Cake Gallery</option>
                        <option value="cookies-pictures">Cookie Gallery</option>
                    </select>

                    <label htmlFor="gallery-files" className={styles.fileBtn}>
                        <GoFileSubmodule className={styles.icon} />
                        <span>{files.length > 0 ? `${files.length} photo(s) selected` : "Choose Photos"}</span>
                    </label>
                    <input
                        id="gallery-files"
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        className={styles.hiddenInput}
                    />

                    <button
                        type="submit"
                        disabled={uploading || files.length === 0}
                        className={styles.publishBtn}
                    >
                        {uploading ? "Uploading..." : "Publish to Gallery"}
                    </button>
                </div>

                {statusMsg && (
                    <p
                        className={`${styles.statusMsg} ${statusMsg.type === "success" ? styles.success : styles.error
                            }`}
                    >
                        {statusMsg.text}
                    </p>
                )}
            </form>

            <hr className={styles.divider} />

            <h3 className={styles.gridHeading}>
                Current {category} Photos ({pictures.length})
            </h3>

            {loadingPics ? (
                <p className={styles.loadingText}>Loading current photos...</p>
            ) : pictures.length === 0 ? (
                <p className={styles.loadingText}>No photos in this gallery yet.</p>
            ) : (
                <div className={styles.photoGrid}>
                    {pictures.map((pic) => (
                        <div key={pic.Key} className={styles.photoItem}>
                            <img src={pic.url} alt="Gallery item" className={styles.photoImg} />
                            <button
                                type="button"
                                onClick={() => handleDelete(pic.Key)}
                                disabled={deletingKey === pic.Key}
                                className={styles.deletePhotoBtn}
                            >
                                {deletingKey === pic.Key ? "Deleting..." : "Delete"}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
