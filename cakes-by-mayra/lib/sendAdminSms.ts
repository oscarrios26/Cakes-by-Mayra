"use server";

export interface Inquiry {
    name: string;
    email: string;
    phone_number: string;
    servings: string;
    date_needed: string;
    delivery_method: string;
    address: string;
    s3: string[];
    cake_finish?: string;
    count?: string;
}

export const sentNotification = async (type: "Cake" | "Cookie", data: Inquiry) => {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    const prefix = process.env.NEXT_PUBLIC_DASHBOARD_PREFIX || "";

    const caption = [
        `${type === "Cake" ? "🎂" : "🍪"} New ${type} Inquiry`,
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone Number: ${data.phone_number}`,
        `Date Needed: ${data.date_needed}`,
        `Servings: ${data.servings}`,
        data.cake_finish ? `Cake Finish: ${data.cake_finish}` : "",
        data.count ? `Count: ${data.count}` : "",
        `Delivery Method: ${data.delivery_method}`,
        data.address ? `Address: ${data.address}` : "",
    ].filter(Boolean).join("\n");


    const safeUrls = (data.s3 ?? []).slice(0, 10).map((key) => encodeURI(`${prefix}/${key}`));

    try {
        if (safeUrls.length === 1) {
            const res = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chat_id: chatId, photo: safeUrls[0], caption }),
            });
            if (res.ok) return;
        } else if (safeUrls.length > 1) {
            const media = safeUrls.map((url, index) => ({
                type: "photo",
                media: url,
                ...index === 0 ? { caption } : {},
            }));
            const res = await fetch(`https://api.telegram.org/bot${token}/sendMediaGroup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chat_id: chatId, media }),
            });
            if (res.ok) return;
        }

        await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text: caption }),
        });
    } catch (error) {
        console.error("Failed to send Telegram notification:", error);
    }
};
