const axios = require("axios");
const fs = require("fs");
const path = require("path");

// Đọc API key
const configPath = path.join(__dirname, "config.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));

// Danh sách giọng
const VOICES = {
  female: {
    id: "EXAVITQu4vr4xnSDxMaL",
    name: "Nữ (Rachel)"
  },
  male: {
    id: "TxGEqnHWrfWFTfGW9XjX",
    name: "Nam (Adam)"
  },
  burt: {
    id: "kdVjFjOXaqExaDvXZECX",
    name: "Burt (Kênh của tôi)"
  }
};

async function textToSpeech(text, voiceKey, options = {}) {
  const voice = VOICES[voiceKey] || VOICES.female;

  // 👉 CHỖ QUAN TRỌNG: dùng path người dùng chọn
  const outputFile =
    options.outputPath || path.join(__dirname, "output.mp3");

  const url = `https://api.elevenlabs.io/v1/text-to-speech/${voice.id}`;

  const response = await axios({
    method: "post",
    url,
    headers: {
      "xi-api-key": config.ELEVEN_API_KEY,
      "Content-Type": "application/json",
      "Accept": "audio/mpeg"
    },
    data: {
      text,
      model_id: options.model || "eleven_multilingual_v2.6",
      voice_settings: {
        stability: options.stability ?? 0.5,
        similarity_boost: options.similarity ?? 0.75,
        speed: options.speed ?? 1.0,
        style_exaggeration: options.style ?? 0.0
      }
    },
    responseType: "arraybuffer"
  });

  fs.writeFileSync(outputFile, response.data);
  return outputFile;
}

module.exports = { textToSpeech, VOICES };
