const express = require("express");
const multer = require("multer");
const uploadFile = require("../service/storage.service");
const songModel = require("../models/song.model");
const getMood = require("../service/ai.service");

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

router.post("/songs", upload.single("audio"), async (req, res) => {
  const file = req.file;

  const fileData = await uploadFile(req.file);
  console.log(fileData);

  const base64AudioFile = Buffer.from(file.buffer).toString("base64");

  const mood = await getMood(base64AudioFile);

  const song = await songModel.create({
    title: req.body.title,
    artist: req.body.artist,
    audio: fileData.url,
    mood: mood,
  });

  res.status(201).json({
    message: "song created successfully!",
    song: song,
  });
});

router.get("/songs", async (req, res) => {
  const { mood } = req.query;

  const songs = await songModel.find({
    mood: mood,
  });

  res.status(200).json({
    message: "song fetched successfully!",
    songs,
  });
});

module.exports = router;
