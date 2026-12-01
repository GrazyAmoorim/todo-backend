// Usado apenas para rodar localmente: npm start
require('dotenv').config();
const app = require('./api/index');

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
