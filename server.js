
import { serve } from '@hono/node-server'
import { Hono } from 'hono';
import { cors } from "hono/cors";

//importera routes
import games from "./routes/games.js";

const app = new Hono()

//koppling till webbplats. Enligt hono ska detta läggas INNAN routes
app.use("*", cors({ origin: "http://localhost:5173"}));

//koppla in routes
//hade flera routes funnits, typ users.js, hade det kunnat stå /users istället eller tillsammans om det ska hämtas
app.route("/games", games);

serve({
    fetch: app.fetch,
    port: 3000
}, (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
})

//för att uppdatera med $set: https://www.mongodb.com/docs/manual/reference/operator/update/set/