import bcrypt from "bcryptjs";
import { dbConnect } from "../lib/config/db";
import Admin from "../lib/models/admin";

//Delete after production for one time sign-up for admin 

async function createSingleAdmin() {
    try {
        const conn = await dbConnect();
        const existingAdmin = await Admin.findOne();
        if (existingAdmin) {
            await conn.close();
            process.exit(0);
        }

        const username = "";
        const plainPassword = "$";
        const hashedPassword = await bcrypt.hash(plainPassword, 12);

        await Admin.create({
            username,
            password: hashedPassword,
        });

        await conn.close();
        process.exit(0);
    } catch (error) {
        process.exit(1);
    }
}

createSingleAdmin();
