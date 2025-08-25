import React from "react";

const Gallery = () => {
  const images = [
    { name: "Retrato de Ana de Armas", src: "src/assets/portrait1.jpg" },
    { name: "Retrato de Julius", src: "src/assets/portrait2.jpg" },
    { name: "Furry + stickers", src: "src/assets/furry1.jpg" },
    { name: "Paisaje en blanco y negro", src: "src/assets/background1.jpg" },
    { name: "Ninja bailarina", src: "src/assets/fullbody1.jpg" },
  ];
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4  rounded-lg p-4">
      {images.map((each, index) => {
        return (
          <li key={index}>
            <img src={each.src}></img>
            <h1>{each.name}</h1>
          </li>
        );
      })}
    </ul>
  );
};

export default Gallery;
