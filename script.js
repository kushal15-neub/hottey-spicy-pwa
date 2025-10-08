const cons =
  "https://newsapi.org/v2/top-headlines?country=us&apiKey=15d4d1fabbc44147b2682d4f2bf509f0";

const contes = document.getElementById("contes");

async function news() {
  try {
    const response = await fetch(cons);
    const data = await response.json();

    contes.innerHTML = data.articles
      .slice(0, 5)
      .map(
        (article) => `
      <div class="news-item">
        <h3>${article.title}</h3>
        <a href="${article.url}" target="_blank">More</a>
      </div>
    `
      )
      .join("");
  } catch (error) {
    contes.innerHTML = "<p>Fail</p>";
  }
}

news();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
