const http = require('http');
// Important en ciblant des fonctions specifiques
const add = require('./math').add;



// La creation d'un serveur HTTP simple

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end(`Operations!\n2 + 3 = ${add(2, 3)}\n2 - 3 = ${subtract(2, 3)}`);
});

// Le serveur ecoute sur le port 3000
server.listen(3000, () => {
    console.log('Serveur ecoute a l\'adresse http://localhost:3000/');
});