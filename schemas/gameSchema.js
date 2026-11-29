//import av validator middleware
import * as z from "zod";

//ett schema för spel
const gameSchema = z.object({
    //ange att title ska vara en sträng, minsta längd 3
    title: z.string().min(3, "Titeln måste innehålla minst 3 tecken"),
    genre: z.string().min(2, "Genre namnet måste vara minst 2 tecken långt"),
    //ange släppår som nummer, mer precis en integer. Minsta tal 1960, högsta 2040
    releaseYear: z.number().int().min(1960, "Året måste vara minst 1960, inte tidigare").max(2040, "Året får inte vara senare än 2040"),
    completed: z.boolean()
})

export default(gameSchema);