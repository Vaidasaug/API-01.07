//!senesne sintakse !

// fetch("https://695e1e512556fd22f6776054.mockapi.io/tvSeries")
//   .then((response) => {
//     return response.json();
//   })
//   .then((resJson) => {
//     console.log(resJson);
//   });

//!naujesnis budas
// const loudData = async () => {
//   const response = await fetch(
//     "https://695e1e512556fd22f6776054.mockapi.io/tvSeries"
//   );
//   const tvSeries = await response.json();
//   console.log(tvSeries);
// };
// loudData();

const tvSeriesContainer = document.getElementById("series-container");

const loudData = async () => {
  const response = await fetch(
    "https://695e1e512556fd22f6776054.mockapi.io/tvSeries"
  );
  const tvSeries = await response.json();
  tvSeries.forEach((tv) => {
    const seriesCard = document.createElement("div");
    seriesCard.classList.add("series-card");

    const title = document.createElement("h1");
    title.innerText = tv.tvSeries;

    const rate = document.createElement("h2");
    rate.innerText = `Rate: ${tv.rate}`;

    const genres = document.createElement("h3");
    genres.innerText = `Genres: ${tv.genres}`;

    const year = document.createElement("h3");
    year.innerText = `Premiered in: ${tv.year}`;

    const img = document.createElement("img");
    img.src = tv.imgUrl;

    seriesCard.append(title, rate, genres, year, img);

    tvSeriesContainer.append(seriesCard);
  });
};
loudData();
