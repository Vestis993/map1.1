const map = L.map('map').setView([20, 0], 2);

// Тайлы OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  noWrap: true
}).addTo(map);

// Точки с НЕСКОЛЬКИМИ картинками
const points = [
  {
    lat: 48.8566,
    lng: 2.3522,
    title: 'Париж',
    images: [
      'images/paris1.jpg',
      'images/paris2.jpg',
      'images/paris3.jpg'
    ]
  },
  {
    lat: 40.7128,
    lng: -74.0060,
    title: 'Нью-Йорк',
    images: [
      'images/newyork1.jpg',
      'images/newyork2.jpg'
    ]
  }
];

// Храним текущий индекс картинки для каждого маркера
const imageIndexes = {};

// Создаём маркеры
points.forEach((p, i) => {
  imageIndexes[i] = 0;

  const popupHtml = `
    <h3>${p.title}</h3>
    <img id="img-${i}" src="${p.images[0]}" width="200"><br>
    <button onclick="prevImg(${i})">◀</button>
    <button onclick="nextImg(${i})">▶</button>
  `;

  L.marker([p.lat, p.lng])
    .addTo(map)
    .bindPopup(popupHtml);
});

// Функции переключения картинок
function prevImg(i) {
  imageIndexes[i] =
    (imageIndexes[i] - 1 + points[i].images.length) %
    points[i].images.length;

  document.getElementById(`img-${i}`).src =
    points[i].images[imageIndexes[i]];
}

function nextImg(i) {
  imageIndexes[i] =
    (imageIndexes[i] + 1) %
    points[i].images.length;

  document.getElementById(`img-${i}`).src =
    points[i].images[imageIndexes[i]];
}