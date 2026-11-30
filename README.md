# Uppgift 2 för fullstack: REST-webbtjänst med backend-ramverk
Uppgiften har gått ut på att skapa en webbtjänst för att hantera data i form av ett fritidsintresse. Jag valde att göra ett spel-api, 
som innehåller data om spel jag har spelat samt om jag har klarat ut dem eller ej.

Webbtjänsten är byggd med Hono och Node.js och använder MongoDB Atlas som databas. API:et är vidare publicerat på Render.

## Tekniker och middleware
- Node.js
- Hono
- MongoDB Atlas
- Zod
- @hono/zod-validator
- PrettyJSON
- CORS
- Render
- Git och Github

## Databas och collection
Denna uppgift har som sagt använt MongoDB Atlas. 
Databasen i fråga heter my_games och collection (samlingen) heter detsamma. Varje dokument (objekt) i collectionen innehåller följande fält:
- title, string
- genre, string
- releaseYear, Number
- completed, Boolean

## API-endpoints
Alla endpoints utgår från: https://uppg2-2-backend-ramverk.onrender.com/

### GET - Hämta alla spel
**/games**

Returnerar samtliga spel som finns lagrade i databasen.

### GET - Hämta ett specifikt spel
**/games/:id**

Hämtar ett spel baserat på dess id i databasen.

### POST - Skapa ett nytt spel
**/games**

Lägger till ett nytt spel i databasen. Exempel på JSON:
`{
  "title": "Elden Ring",
  "genre": "RPG",
  "releaseYear": 2022,
  "completed": false
}`

### PUT - Uppdatera ett spel
**/games/:id**

Uppdaterar info för ett befintligt spel baserat på dess id. Samma body som ovan

### DELETE - Radera ett spel
**/games/:id**

Raderar ett spel från databasen baserat på dess ID.

## Felhantering och validering
Data som skickas kontrolleras med Zod innan den sparas i databasen. Den kontrollerar bland annat:
- Att titeln innehåller minst 3 tecken
- Att genren innehåller minst 2 tecken
- Att utgivningsåret inte är tidigare än 1960 samt inte senare än 2040
- Att fälten har rätt datatyper

Med Zod kan ett schema för ett objekt se ut såhär:
```
const gameSchema = z.object({

    title: z.string().min(3, "Titeln måste innehålla minst 3 tecken"),
    
    genre: z.string().min(2, "Genre namnet måste vara minst 2 tecken långt"),
    
    releaseYear: z.number().int().min(1960, "Året måste vara minst 1960, inte tidigare").max(2040, "Året får inte vara senare än 2040"),
    
    completed: z.boolean()
})
```
## Publicering
Då API:et är publicerat via Render så kan första förfrågan ta lite längre tid. Tjänster via Render har en tendens att "ta en tupplur"
om den använder gratis-versionen och är inaktiv för länge.

## Testning
CRUD-funktionaliteten för API:et har testats via Postman. Validering av felaktig data har även testats.

## Klona repository
För att klona detta repo ange detta:
```
git clone https://github.com/Kiim94/uppg2-2-backend-ramverk.git
```
