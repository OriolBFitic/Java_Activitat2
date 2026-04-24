const express = require("express");
const convert = require("xml-js");

const app = express();
const PORT = 3000;


app.use(express.json());


app.use(express.static("public"));



app.post("/convert", (req, res) => {
  const { data } = req.body;

  const result = data.toUpperCase(); 
  res.json({ result });
});

app.post("/convertTOXMl", (req, res) => {
  const { data } = req.body;
  let textRebut = '{"key1":value1,"key2":value2,"key3":value3}';

  textRebut = data;

  textRebut = textRebut.replace("{", "");
  textRebut = textRebut.replace("}", "");
  textRebut = textRebut.replace(/"/g, "");

  let keyvalues = [];
  keyvalues = textRebut.split(",");

  let keys = [];
  let values = [];

  for (let i = 0; i < keyvalues.length; i++) {
    let temp = keyvalues[i].split(":");

    if (temp.length === 2) {
      keys.push(temp[0].trim());
      values.push(temp[1].trim());
    }
  }

  let xml = "";
  xml += "<arrel>";

  for (let i = 0; i < keys.length; i++) {
    xml += "<" + keys[i] + ">";
    xml += values[i];
    xml += "</" + keys[i] + ">";
  }

  xml += "</arrel>";

  console.log(xml);
  const result = xml;

  res.json({ result });
});


// Activitat 2: XML a JSON amb la llibreria xml-js
app.post("/xmlToJson", (req, res) => {
  const { data } = req.body;

  const result = convert.xml2json(data, {
    compact: true,
    spaces: 4
  });

  res.json({ result });
});


// Activitat 2: JSON a XML amb la llibreria xml-js
app.post("/jsonToXml", (req, res) => {
  const { data } = req.body;

  const jsonObject = JSON.parse(data);

  const result = convert.js2xml(jsonObject, {
    compact: true,
    spaces: 4
  });

  res.json({ result });
});


app.listen(PORT, () => {
  console.log(`Servidor a http://localhost:${PORT}`);
});