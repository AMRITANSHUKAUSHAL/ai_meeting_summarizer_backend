const { AssemblyAI } = require("assemblyai")
const fs = require("fs")

const client = new AssemblyAI({
    apiKey:process.env.API_KEY
})

async function transcribeAudio(filePath){
    try{
        const transcript = await client.transcripts.transcribe({
            audio:filePath,
            speech_models:[
                "universal-2"
            ]
        });
        
        return transcript.text;
    }catch(error){
        console.log(error)
        throw new Error("Transcription Failed")
    }
}

module.exports = transcribeAudio;