const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function getMood(base64AudioFile) {
  const contents = [
    { text: "Please give me the mood of this song." },
    {
      inlineData: {
        mimeType: "audio/mp3",
        data: base64AudioFile,
      },
    },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config: {
      systemInstruction: `
        You are an expert in detecting the song mood.
        You have 5 category of mood (happy,sad,angry,surprise,neutral) category.
        You have to choose one of the category which suits best for the song. 
        You just have to tell mood no other word.
        The mood name always be in lowercase.
        `,
    },
  });

  return response.text;
}

module.exports = getMood;
