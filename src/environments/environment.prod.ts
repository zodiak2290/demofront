export const environment = {
  production: true,
  apiHeroku: 'https://proyectoestadisticas.herokuapp.com/api/',
  // Proxy del chat IA (spec 006): Cloudflare Worker.
  chatIaUrl: 'https://chat-ia-alberto.albon-marvel2290.workers.dev',
  firebase: {
    apiKey: "AIzaSyBil8mss8fev_ntDGqEIuMMd4L9OmZAG1A",
    authDomain: "cvweb-17bce.firebaseapp.com",
    projectId: "cvweb-17bce",
    storageBucket: "cvweb-17bce.appspot.com",
    messagingSenderId: "500684115567",
    appId: "1:500684115567:web:3bad5f613ba56e155d079a",
    measurementId: "G-3EQPKRCKB0"
  },


  realtimefirebase:{
    apiKey: "AIzaSyBil8mss8fev_ntDGqEIuMMd4L9OmZAG1A",
    authDomain: "cvweb-17bce.firebaseapp.com",
    // For databases not in the us-central1 location, databaseURL will be of the
    // form https://[databaseName].[region].firebasedatabase.app.
    // For example, https://your-database-123.europe-west1.firebasedatabase.app
    databaseURL: "https://cvweb-17bce-default-rtdb.firebaseio.com",
    storageBucket: "cvweb-17bce.appspot.com"
  }


};
