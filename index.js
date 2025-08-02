import twilio from 'twilio';
import "dotenv/config";

const auth = {
    id: process.env.TWILIO_PROJECT, // Your Twilio Project ID
    token: process.env.TWILIO_TOKEN // Your Twilio Token

}

const client = twilio(auth.id, auth.token);

async function createMessage() {
    const message = await client.messages.create({
        body: "Hi, Matthew!",
        from: "+18556803890",
        to: "+19125893385"
    })
    console.log(message.body);
}

createMessage();