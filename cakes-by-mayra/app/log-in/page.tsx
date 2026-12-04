"use client";
import styles from "./log-in.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Credentials {
    username: string;
    password: string;
}

export default function LogIn() {
    const router = useRouter();
    const [credentials, setCredentials] = useState<Credentials>({
        username: "",
        password: "",
    });
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(credentials),
            });
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || "Invalid username or password");
            }
            localStorage.setItem("token", data.token);
            router.push("/dashboard");
            router.refresh();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles["form-div"]}>
            <form className={styles["form"]} onSubmit={handleSubmit}>
                <h1>ADMIN LOG IN</h1>
                <input
                    type="text"
                    placeholder="Username"
                    name="username"
                    value={credentials.username}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={credentials.password}
                    onChange={handleChange}
                    required
                />
                {error && <p className={styles["error-msg"]}>{error}</p>}
                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Log In"}
                </button>
            </form>
        </div>
    );
}
