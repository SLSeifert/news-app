import "bootstrap/dist/css/bootstrap.min.css";

const apiKey = process.env.NEWS_API_KEY;
const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

async function fetchNews() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    displayNews(data.articles);
  } catch (error) {
    console.error("There was an error", error);
  }
}

fetchNews();

function displayNews(articles) {
  const newsDiv = document.getElementById("news");
  newsDiv.className = "row";
  for (const article of articles) {
    const colDiv = document.createElement("div");
    colDiv.className = "col-md-4 mb-4";

    const cardDiv = document.createElement("div");
    cardDiv.className = "card h-100";
    colDiv.appendChild(cardDiv);

    const image = document.createElement("img");
    image.className = "card-img-top";
    image.src = article.urlToImage || "https://via.placeholder.com/150";
    image.onerror = function () {
      this.src = "https://via.placeholder.com/150";
      this.onerror = null; 
    };
    cardDiv.appendChild(image);

    const articleDiv = document.createElement("div");
    articleDiv.className = "card-body";
    cardDiv.appendChild(articleDiv);

    const title = document.createElement("h5");
    title.className = "card-title";
    title.textContent = article.title;
    articleDiv.appendChild(title);

    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent = article.description;
    articleDiv.appendChild(description);

    const contentBtn = document.createElement("a");
    contentBtn.classList.add("btn", "btn-primary");
    contentBtn.href = article.url;
    contentBtn.textContent = "SEE FULL ARTICLE";
    articleDiv.appendChild(contentBtn);

    newsDiv.appendChild(colDiv);
  }
}
