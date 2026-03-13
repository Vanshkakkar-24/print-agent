const WebSocket = require("ws");
const express = require("express");

const app = express();
app.use(express.json());

/* ---------------------------------------
   HEALTH CHECK ENDPOINT
--------------------------------------- */

app.get("/health", (req, res) => {
    res.status(200).send("OK");
});

/* ---------------------------------------
   EXPRESS API
--------------------------------------- */

let printers = [];

app.post("/print", (req, res) => {

    const content = req.body.content;

    console.log("Print request received");

    printers.forEach(p => {
        p.send(JSON.stringify({
            type: "print",
            content: content
        }));
    });

    res.send("Print job sent");

});

/* ---------------------------------------
   SERVER + WEBSOCKET (RENDER COMPATIBLE)
--------------------------------------- */

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {

    console.log("Printer connected");

    printers.push(ws);

    ws.on("close", () => {
        printers = printers.filter(p => p !== ws);
        console.log("Printer disconnected");
    });

});