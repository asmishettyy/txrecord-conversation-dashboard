const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());

const TOKEN = "ec783627f76238476eab9f6bbeb49bc1faea06f5";

const api = axios.create({
  baseURL: "https://echo.txcontact.com/txrecord",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    accept: "application/json",
  },
});

// ================= SEARCH API =================

app.get("/api/search", async (req, res) => {
  try {
    const response = await api.get("/api/search/");
    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

// ================= TRANSCRIPT API =================

app.get("/api/transcript/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await api.get(
      `/api/speechdata/?sl_trans_id=${id}`
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

// ================= SUMMARY API =================

app.get("/api/summary/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await api.get(
      `/api/speechdata/?sl_trans_id=${id}`
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

// ================= EVALUATION API =================

app.get("/api/evaluations", async (req, res) => {
  try {
    const response = await api.get("/api/evaluations/");
    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

// ================= AUDIO API =================

app.get("/api/audio/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await api.get(
      `/playrec/${id}`,
      {
        responseType: "stream",
      }
    );

    res.setHeader("Content-Type", "audio/mpeg");

    response.data.pipe(res);
  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

// ================= START SERVER =================

app.listen(5000, () => {
  console.log("Server running on port 5000");
});