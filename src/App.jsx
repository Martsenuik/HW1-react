import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const myName = "Alina";
  const URL =
    "https://vetgroom.com.ua/wp-content/uploads/2021/01/chixuaxua.jpg";
  const alt = "щеня";
  const site = {
    name: "chatGPT",
    url: "https://chatgpt.com/",
  };
  const number1 = 43;
  const number2 = 58;
  const result = number1 + number2;
  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <>
      <h1>{myName}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={URL} alt={alt} />

      <a href={site.url}> СhatGPT the best site</a>
      <p>
        {number1} + {number2} = {result}
      </p>
      <ul>
        {colors.map((color) => (
          <li>{color}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
