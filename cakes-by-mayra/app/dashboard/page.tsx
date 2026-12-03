"use client";
import styles from "./dashboard.module.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import GalleryUploader from "@/app/components/GalleryUploader/GalleryUploader";

interface ClientOrder {
    _id: string;
    name: string;
    email: string;
    phone_number: string;
    servings: string;
    count?: string;
    date_needed: string;
    cake_finish?: string;
    delivery_method: string;
    address?: string;
    s3: string[];
    createdAt?: string;
    type?: "Cake" | "Cookie";
}

export default function DashboardPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"cakes" | "cookies" | "gallery">("cakes");
    const [cakeOrders, setCakeOrders] = useState<ClientOrder[]>([]);
    const [cookieOrders, setCookieOrders] = useState<ClientOrder[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/log-in");
            return;
        }
        const fetchAllOrders = async () => {
            const token = localStorage.getItem("token");
            const headers: HeadersInit = token
                ? { Authorization: `Bearer ${token}` }
                : {};

            try {
                const [cakesRes, cookiesRes] = await Promise.all([
                    fetch("/api/cake-clients", { headers }),
                    fetch("/api/cookie-clients", { headers }),
                ]);

                if (cakesRes.status === 401 || cookiesRes.status === 401) {
                    localStorage.removeItem("token");
                    router.push("/login");
                    return;
                }

                if (!cakesRes.ok || !cookiesRes.ok) {
                    throw new Error("Failed to fetch orders");
                }

                const [cakesData, cookiesData] = await Promise.all([
                    cakesRes.json(),
                    cookiesRes.json(),
                ]);

                const cakesWithType = (cakesData || []).map((order: ClientOrder) => ({
                    ...order,
                    type: "Cake" as const,
                }));

                const cookiesWithType = (cookiesData || []).map((order: ClientOrder) => ({
                    ...order,
                    type: "Cookie" as const,
                }));

                setCakeOrders(cakesWithType);
                setCookieOrders(cookiesWithType);
            } catch {
                setError("Failed to load client inquiries.");
            } finally {
                setLoading(false);
            }
        };
        fetchAllOrders();
    }, [router]);

    const handleDelete = async (order: ClientOrder) => {
        const confirmDelete = window.confirm(`Remove ${order.name}'s ${order.type?.toLowerCase()} inquiry?`);

        if (!confirmDelete) return;

        const endpoint = order.type === "Cake"
            ? `/api/cake-clients/${order._id}`
            : `/api/cookie-clients/${order._id}`;

        const token = localStorage.getItem("token");

        try {
            const response = await fetch(endpoint, {
                method: "DELETE",
                headers: {
                    Authorization: token ? `Bearer ${token}` : "",
                },
            });

            if (!response.ok) {
                throw new Error("Failed to delete inquiry");
            }

            if (order.type === "Cake") {
                setCakeOrders((prev) => prev.filter((item) => item._id !== order._id));
            } else {
                setCookieOrders((prev) => prev.filter((item) => item._id !== order._id));
            }
        } catch {
            alert("Could not delete inquiry. Please try again.");
        }
    };


    const handleLogout = async () => {
        const token = localStorage.getItem("token");
        try {
            await fetch("/api/log-out", {
                method: "POST",
                headers: {
                    Authorization: token ? `Bearer ${token}` : "",
                },
            });
        } finally {
            localStorage.removeItem("token");
            router.push("/log-in");
        }
    };


    const displayedOrders = activeTab === "cakes" ? cakeOrders : cookieOrders;

    if (loading) {
        return <p className={styles.statusText}>Loading dashboard...</p>;
    }

    return (
        <div className={styles.dashboardContainer}>
            <div className={styles.topBar}>
                <div>
                    <h1 className={styles.heading}>ADMIN DASHBOARD</h1>
                </div>
                <button onClick={handleLogout} className={styles.logoutBtn}>
                    Log Out
                </button>
            </div>

            <div className={styles.tabsRow}>
                <button
                    onClick={() => setActiveTab("cakes")}
                    className={`${styles.tabBtn} ${activeTab === "cakes" ? styles.activeTab : ""}`}
                >
                    Cakes ({cakeOrders.length})
                </button>
                <button
                    onClick={() => setActiveTab("cookies")}
                    className={`${styles.tabBtn} ${activeTab === "cookies" ? styles.activeTab : ""}`}
                >
                    Cookies ({cookieOrders.length})
                </button>
                <button
                    onClick={() => setActiveTab("gallery")}
                    className={`${styles.tabBtn} ${activeTab === "gallery" ? styles.activeTab : ""}`}>
                    + Gallery Photos
                </button>
            </div>

            {error && <p className={styles.errorBanner}>{error}</p>}

            {activeTab === "gallery" ? (
                <GalleryUploader />
            ) : displayedOrders.length === 0 ? (
                <div className={styles.emptyCard}>
                    <p>No active {activeTab} inquiries right now.</p>
                </div>
            ) : (
                <div className={styles.ordersGrid}>
                    {displayedOrders.map((order) => (
                        <div key={order._id} className={styles.orderCard}>
                            <div className={styles.cardHeader}>
                                <div>
                                    <span
                                        className={`${styles.badge} ${order.type === "Cake" ? styles.cakeBadge : styles.cookieBadge
                                            }`}
                                    >
                                        {order.type} Order
                                    </span>
                                    <h2 className={styles.clientName}>{order.name}</h2>
                                </div>
                                <button
                                    onClick={() => handleDelete(order)}
                                    className={styles.deleteBtn}
                                >
                                    Delete
                                </button>
                            </div>

                            <div className={styles.detailsGrid}>
                                <p>
                                    <strong>Date Needed:</strong> {order.date_needed}
                                </p>
                                <p>
                                    <strong>Email:</strong>{" "}
                                    <a href={`mailto:${order.email}`}>{order.email}</a>
                                </p>
                                <p>
                                    <strong>Phone:</strong>{" "}
                                    <a href={`tel:${order.phone_number}`}>{order.phone_number}</a>
                                </p>
                                <p>
                                    <strong>{order.type === "Cake" ? "Servings:" : "Quantity:"}</strong>{" "}
                                    {order.servings}
                                    {order.count ? ` (${order.count} dozen)` : ""}
                                </p>
                                {order.cake_finish && (
                                    <p>
                                        <strong>Finish:</strong> {order.cake_finish}
                                    </p>
                                )}
                                <p>
                                    <strong>Fulfillment:</strong> {order.delivery_method}
                                </p>
                                {order.address && (
                                    <p className={styles.fullSpan}>
                                        <strong>Delivery Address:</strong> {order.address}
                                    </p>
                                )}
                            </div>

                            {order.s3 && order.s3.length > 0 && (
                                <div className={styles.imagesSection}>
                                    <p className={styles.imagesLabel}>Reference Photos (click to enlarge):</p>
                                    <div className={styles.imagesRow}>
                                        {order.s3.map((key, idx) => {
                                            const imgUrl = `${process.env.NEXT_PUBLIC_DASHBOARD_PREFIX}/${key}`;
                                            return (
                                                <a
                                                    key={idx}
                                                    href={imgUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={styles.imageLink}
                                                >
                                                    <img
                                                        src={imgUrl}
                                                        alt={`${order.name}`}
                                                        className={styles.refImg}
                                                    />
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
