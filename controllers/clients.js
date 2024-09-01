import Cake from "../models/cake.js";
import Cookie from "../models/cookie.js";
import twilio from "twilio";

// const accountSid = process.env.TWILIO_ACCOUNT_SID;
// const authToken = process.env.TWILIO_AUTH_TOKEN;
// const inquirie = twilio(accountSid, authToken);
const accountSid = "AC4c2a002505cfa2bf7c38bd6c6000cda0";
const authToken = "b3bf4809665deeb45d0def60de21bf9e";
const inquirie = twilio(accountSid, authToken);

export const createCakeClient = async (req, res) => {
	try {
		const client = new Cake(req.body);
		await client.save();
		res.status(201).json(client);
		const message = await inquirie.messages.create({
			body: `You got a new inquirie created by ${req.body.name}`,
			from: "+18559642615",
			to: "+8179873698",
		});
		console.log(message.body);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const getCakeClients = async (req, res) => {
	try {
		const clients = await Cake.find();
		res.json(clients);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const getCakeClient = async (req, res) => {
	try {
		const client = await Cake.findById(req.params.id);
		res.json(client);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const updateCakeClient = async (req, res) => {
	try {
		if (await Cake.findById(req.params.id)) {
			const client = await Cake.findByIdAndUpdate(req.params.id, req.body, {
				new: true,
			});
			res.status(200).json(client);
		} else {
			throw new Error(`Client ${req.params.id} does not exist!`);
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const deleteCakeClient = async (req, res) => {
	try {
		const { id } = req.params;
		const deleted = await Cake.findByIdAndDelete(id);
		if (deleted) {
			return res.status(200).send("Client deleted");
		}
		throw new Error("Client not found");
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

///////////////////////////////////////////////////////////////////////////////////

export const createCookieClient = async (req, res) => {
	try {
		const client = new Cookie(req.body);
		await client.save();
		res.status(201).json(client);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const getCookieClients = async (req, res) => {
	try {
		const clients = await Cookie.find();
		res.json(clients);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const getCookieClient = async (req, res) => {
	try {
		const client = await Cookie.findById(req.params.id);
		res.json(client);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const updateCookieClient = async (req, res) => {
	try {
		if (await Cookie.findById(req.params.id)) {
			const client = await Cookie.findByIdAndUpdate(req.params.id, req.body, {
				new: true,
			});
			res.status(200).json(client);
		} else {
			throw new Error(`Client ${req.params.id} does not exist!`);
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};

export const deleteCookieClient = async (req, res) => {
	try {
		const { id } = req.params;
		const deleted = await Cookie.findByIdAndDelete(id);
		if (deleted) {
			return res.status(200).send("Client deleted");
		}
		throw new Error("Client not found");
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};
