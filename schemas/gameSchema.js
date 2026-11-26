//import av validator middleware
import * as z from "zod";

//ett schema för spel
const gameSchema = z.object({
    //ange att title ska vara en sträng, minsta längd 3
    title: z.string().min(3),
    genre: z.string().min(2),
    //ange släppår som nummer, mer precis en integer. Minsta tal 1960, högsta 2040
    releaseYear: z.number().int().min(1960).max(2040),
    completed: z.boolean()
})

export default(gameSchema);