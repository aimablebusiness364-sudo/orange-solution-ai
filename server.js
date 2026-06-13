const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
 apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {

 try {

  const question = req.body.message;

  const response = await openai.chat.completions.create({
   model: "gpt-4o-mini",
   messages: [
    {
     role: "system",
     content: "Tu es un assistant Orange RDC. Réponds clairement aux agents Orange RDC."
    },
    {
     role: "user",
     content: question
    }
   ]
  });

  res.json({
   reply: response.choices[0].message.content
  });

 } catch (error) {

  res.status(500).json({
   error: error.message
  });

 }

});

app.get("/", (req,res)=>{
 res.send("Orange Solution AI actif");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
 console.log("Serveur démarré");
});
