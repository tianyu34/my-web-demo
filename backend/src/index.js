import express from "express";
import cors from "cors";
import { resumeData } from "./resume-data.js";

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

app.get("/api/resume", (req, res) => {
  res.json(resumeData);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: "name, email, and message are required"
    });
  }

  return res.json({
    success: true,
    message: "感谢你的联系！我们会尽快回复。",
    data: { name, email }
  });
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
