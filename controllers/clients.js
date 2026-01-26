import Cake from "../models/cake.js";
import Cookie from "../models/cookie.js";

export const createCakeClient = async (req, res) => {
  try {
    const client = new Cake(req.body);
    await client.save();
    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCakeClients = async (req, res) => {
  try {
    const clients = await Cake.find({ is_deleted: false });
    res.status(200).json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCakeClient = async (req, res) => {
  try {
    const client = await Cake.findById(req.params.id);
    res.status(200).json(client);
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
    const clients = await Cookie.find({ is_deleted: false });
    res.status(200).json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCookieClient = async (req, res) => {
  try {
    const client = await Cookie.findById(req.params.id);
    res.status(200).json(client);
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
