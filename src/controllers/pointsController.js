const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '../data/points.json');

exports.createPoint = (req, res) => {
  const points = JSON.parse(fs.readFileSync(file));
  points.push(req.body);
  fs.writeFileSync(file, JSON.stringify(points, null, 2));
  res.json({ message: 'Ponto cadastrado com sucesso' });
};

exports.getPoints = (req, res) => {
  const points = JSON.parse(fs.readFileSync(file));
  res.json(points);
};
