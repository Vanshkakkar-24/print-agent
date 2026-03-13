const WebSocket = require("ws");
const express = require("express");

const app = express();
app.use(express.json());

const wss = new WebSocket.Server({ port: 8080 });

let printers = [];

wss.on("connection", (ws) => {

    console.log("Printer connected");

    printers.push(ws);

    ws.on("close", () => {
        printers = printers.filter(p => p !== ws);
        console.log("Printer disconnected");
    });

});

app.post("/print", (req, res) => {

    const content = req.body.content;

    printers.forEach(p => {
        p.send(JSON.stringify({
            type: "print",
            content: content
        }));
    });

    res.send("Print job sent");

});

app.listen(3000, () => {
    console.log("Print API running on port 3000");
});