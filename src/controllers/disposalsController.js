const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '../data/disposals.json');

exports.registerDisposal = (req, res) => {
  const disposals = JSON.parse(fs.readFileSync(file));
  disposals.push(req.body);
  fs.writeFileSync(file, JSON.stringify(disposals, null, 2));
  res.json({ message: 'Descarte registrado com sucesso' });
};

exports.getDisposals = (req, res) => {
  const disposals = JSON.parse(fs.readFileSync(file));
  res.json(disposals);
};
