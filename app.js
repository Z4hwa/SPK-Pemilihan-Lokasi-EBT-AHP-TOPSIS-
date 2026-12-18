const express = require('express'), layouts = require('express-ejs-layouts'), path = require('path');
const { sequelize, Location } = require('./models');
const app = express();
app.set('view engine', 'ejs'); app.set('views', path.join(__dirname, 'views'));
app.use(layouts); app.set('layout', 'layout');
app.use(express.urlencoded({ extended: false, limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', require('./routes'));
app.use((err, req, res, next) => res.status(400).render('error', { title: 'Terjadi kesalahan', message: err.errors ? err.errors.map(e => e.message).join('; ') : err.message }));
(async () => {
  await sequelize.sync({ alter: true });
  if (await Location.count() === 0) await require('./data/seed')();
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`SPK EBT berjalan di http://localhost:${port}`));
})();
