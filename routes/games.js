//Hono rekommenderar inte att man använder "Controllers". istälet app.route():
//https://hono.dev/docs/guides/best-practices#building-a-larger-application

//validator middleware
import { zValidator } from "@hono/zod-validator";

import { ObjectId } from "mongodb";
import { Hono } from "hono";

//hämta databas connection och schema
import db from "../database/db.js";
import gameSchema from "../schemas/gameSchema.js";

const app = new Hono();

//get alla spel från api
app.get("/", async (c) => {
    const games = await db.collection("my_games").find({}).toArray();
    return c.json(games);
});

app.get("/:id", async (c) => {
    const id = c.req.param("id");
    if(!ObjectId.isValid(id)){
        return c.json({ message: "Invalid game ID!"}, 400);
    }

    const game = await db.collection("my_games").findOne({ _id: new ObjectId(id)});

    if(!game){
        return c.json({ message: "Game not found!"}, 404)
    }
    return c.json(game);
});

//post route
app.post("/", zValidator("json", gameSchema), async (c) => {
    const gameData = c.req.valid("json");

    const result = await db.collection("my_games").insertOne(gameData);

    //skillnad express: res.status(201).json(result). hono: return c.json({game}, 201)
    return c.json({
        _id: result.insertedId,
        title:gameData.title,
        genre: gameData.genre,
        releaseYear: gameData.releaseYear,
        completed: gameData.completed
    }, 201);
});

//put route
app.put("/:id", zValidator("json", gameSchema), async (c) => {
    const id = c.req.param("id");

    //om inget giltigt id hittas
    if(!ObjectId.isValid(id)){
        return c.json({ message: "Invalid game ID!"}, 400);
    }

    //hämta body för att kunna spara över
    const body = c.req.valid("json");

    const result = await db.collection("my_games").updateOne(
        //hämta id
        {_id: new ObjectId(id)},
        {
            //$set: uppdaterings operator ersätter värdet av ett fält med något annat
            $set:{
                title:body.title,
                genre: body.genre,
                releaseYear: body.releaseYear,
                completed:body.completed
            }
        }
    );

    if(result.matchedCount === 0){
        return c.json({message: "Game not found"}, 404);
    }

    return c.json({ message: `Game ${id} updated` });
});

app.delete("/:id", async (c) => {
    const id = c.req.param("id");
    if(!ObjectId.isValid(id)){
        return c.json({ message: "Invalid game ID!"}, 400);
    }

    const result = await db.collection("my_games").deleteOne({ _id: new ObjectId(id)});

    //om hittat index är -1, felmeddelande (finns inte i arrayen)
    if (result.deletedCount === 0) {
        return c.json({ message: "Game not found!" }, 404);
    }

    return c.json({ message: `Game ${id} deleted` });
});

export default app;