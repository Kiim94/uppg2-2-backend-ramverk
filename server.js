
import { serve } from '@hono/node-server'
import { Hono } from 'hono';
import { cors } from "hono/cors";
import {prettyJSON} from "hono/pretty-json";

//importera routes
import games from "./routes/games.js";

const app = new Hono()

//koppling till webbplats. Enligt hono ska detta läggas INNAN routes
//ingen frontend kopplat just nu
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

serve({
    fetch: app.fetch,
    port: port,
}, (info) => {
    console.log(`Server is running on port ${info.port}`)
})

//för att uppdatera med $set: https://www.mongodb.com/docs/manual/reference/operator/update/set/