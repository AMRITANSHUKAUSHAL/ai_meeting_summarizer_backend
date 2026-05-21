const OpenAI = require("openai");


const client = new OpenAI({
    apiKey:process.env.GROQ_API_KEY,
    baseURL:"https://api.groq.com/openai/v1"
})

async function generateSummary(transcript){
    try{

        const completion = await client.chat.completions.create({
            model:"llama-3.3-70b-versatile",

            messages:[
                {
                role: "system",
                content: "you are an AI meeting Assistant"
                },
                {
                    role:"user",
                    content:`Summarize this meeting .
                    
                    Extract:
                    -key points
                    -action items
                    -blockers
                    -decision
                    
                    Transcript:
                    ${transcript}

                    `
                },
                
            ],
            temperature:0.5
        });

        return completion.choices[0].message.content;

    }catch(error){
        console.log(error);
        throw new Error("AI Summary Failed");
    }
}


module.exports = generateSummary;