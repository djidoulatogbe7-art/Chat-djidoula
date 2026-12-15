// 1. On appelle les outils qu'on a installés
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

// 2. On crée le serveur
const app = express();
const server = http.createServer(app);
const io = new Server(server);

// 3. Quand quelqu'un ouvre la page, on lui envoie index.html
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// 4. Quand quelqu'un se connecte au chat
io.on('connection', (socket) => {
  console.log('Un utilisateur est connecté');

  // Quand quelqu'un envoie un message, on l'envoie à TOUT LE MONDE
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });

  // Quand quelqu'un quitte
  socket.on('disconnect', () => {
    console.log('Un utilisateur est parti');
  });
});

// 5. On allume le serveur sur le port 3000
const PORT = process.env.PORT || 3000;
server.listen(PORT, () =>{
  console.log('Serveur allumé sur port' + PORT);
});