
import { serve } from '@hono/node-server'
import { Hono } from 'hono';
import { cors } from "hono/cors";
import {prettyJSON} from "hono/pretty-json";

//importera routes
import games from "./routes/games.js";

//instans av nytt Hono-objekt för att kunna använda funktioner implementerade i Hono
const app = new Hono();

//koppling till webbplats. Enligt hono ska detta läggas INNAN routes
//ingen frontend kopplat just nu, så nedan är "tom"
app.use("*", cors());

//test av prettyJSON
app.use(prettyJSON({
    force: true,
    space:4
}));

app.get("/", (c) => {
    return c.json({ message: "Backend is running! Check /games! Render has been used, it can be sleepy."});
})

//koppla in routes
//hade flera routes funnits, typ users.js, hade det kunnat stå /users istället eller tillsammans om det ska hämtas
app.route("/games", games);

const port = Number(process.env.PORT) || 3000;

//som express app.listen: 
//serve startar servern. Lyssnar efter inkommande HTTP-anrop
serve({
    fetch: app.fetch, //hantera request som kommer in
    port: port, //anger vilken port som lyssnas på
}, (info) => { //visa info om vad som lyssnas på. info är valfritt namn
    console.log(`Server is running on port ${info.port}`)
});

//för att uppdatera med $set: https://www.mongodb.com/docs/manual/reference/operator/update/set/