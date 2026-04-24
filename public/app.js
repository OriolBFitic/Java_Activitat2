const input = document.getElementById("input");
const output = document.getElementById("output");


const btn = document.getElementById("btn");
const btnToXML = document.getElementById("btnToXML");
const btnXmlToJson = document.getElementById("btnXmlToJson");
const btnJsonToXml = document.getElementById("btnJsonToXml");

btn.addEventListener("click", async () => {

  const text = document.getElementById("input").value;

  const res = await fetch("/convert", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();

  document.getElementById("output").value = json.result;
});

btnToXML.addEventListener("click", async () => {

  const text = document.getElementById("input").value;

  const res = await fetch("/convertTOXMl", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();

  document.getElementById("output").value = json.result;
});

btnXmlToJson.addEventListener("click", async () => {

  const text = document.getElementById("input").value;

  const res = await fetch("/xmlToJson", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();

  document.getElementById("output").value = json.result;
});

btnJsonToXml.addEventListener("click", async () => {

  const text = document.getElementById("input").value;

  const res = await fetch("/jsonToXml", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();

  document.getElementById("output").value = json.result;
});