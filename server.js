import express from "express";
import { ExpressPeerServer } from "peer";
import { createServer } from "http";

const app = express();

const server = createServer(function (req, res) {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello world!");
});

const peerServer = ExpressPeerServer(server, {
    allow_discovery: true
})

app.get("/", (req, res) => {
    console.log("Hii");
    res.status(200).json({
        Message: "hii",
    });
});

app.use("/myapp", peerServer)

server.listen(5000, () => {
    console.log("Server started");
    console.log(`PeerJS server running on port 5000`);
});
