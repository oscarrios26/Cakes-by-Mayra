import Cake from "../models/cake.js";
import Cookie from "../models/cookie.js";
import { SinchClient } from "@sinch/sdk-core";

const sinchClient = new SinchClient({
	projectId: "a3d7b3a5-4dc2-4641-a941-595b834be2ed",
	keyId: "d49c1e8d-5bde-4a17-881d-97210c3ce6c8",
	keySecret: "C_iOLrGj-U8fWDELl.JNQfhBe8",
});

export const createCakeClient = async (req, res) => {
	try {
		const client = new Cake(req.body);
		await client.save();
		res.status(201).json(client);
		const response = await sinchClient.sms.batches.send({
			sendSMSRequestBody: {
				to: ["8179873698"],
				from: "+12068489512",
				body: "This is a test message using the Sinch Node.js SDK.",
			},
		});

		console.log(JSON.stringify(response));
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
