import Cake from "../models/cake.js";
import Cookie from "../models/cookie.js";
import type { Request, Response } from "express";

export const createCakeClient = async (req: Request, res: Response) => {
  try {
    const client = new Cake(req.body);
    await client.save();
    res.status(201).json(client);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getCakeClients = async (req: Request, res: Response) => {
  try {
    const clients = await Cake.find({ is_deleted: false });
    res.status(200).json(clients);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getCakeClient = async (req: Request, res: Response) => {
  try {
    const client = await Cake.findById(req.params.id);
    res.status(200).json(client);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateCakeClient = async (req: Request, res: Response) => {
  try {
    if (await Cake.findById(req.params.id)) {
      const client = await Cake.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      res.status(200).json(client);
    } else {
      throw new Error(`Client ${req.params.id} does not exist!`);
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteCakeClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await Cake.findByIdAndDelete(id);
    if (deleted) {
      return res.status(200).send("Client deleted");
    }
    throw new Error("Client not found");
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

///////////////////////////////////////////////////////////////////////////////////

export const createCookieClient = async (req: Request, res: Response) => {
  try {
    const client = new Cookie(req.body);
    await client.save();
    res.status(201).json(client);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getCookieClients = async (req: Request, res: Response) => {
  try {
    const clients = await Cookie.find({ is_deleted: false });
    res.status(200).json(clients);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getCookieClient = async (req: Request, res: Response) => {
  try {
    const client = await Cookie.findById(req.params.id);
    res.status(200).json(client);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateCookieClient = async (req: Request, res: Response) => {
  try {
    if (await Cookie.findById(req.params.id)) {
      const client = await Cookie.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      res.status(200).json(client);
    } else {
      throw new Error(`Client ${req.params.id} does not exist!`);
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteCookieClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await Cookie.findByIdAndDelete(id);
    if (deleted) {
      return res.status(200).send("Client deleted");
    }
    throw new Error("Client not found");
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};
