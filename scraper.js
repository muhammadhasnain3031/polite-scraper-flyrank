const fs = require("fs");
const axios = require("axios");
const cheerio = require("cheerio");

async function getRobotsRules(baseUrl) {
  const robotsUrl = `${baseUrl}/robots.txt`;
  try {
    const response = await axios.get(robotsUrl);
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log("robots.txt exist nahi karta — scraping allowed treat kar rahe hain.");
      return null;
    }
    console.log("Kuch aur error aaya:", error.message);
    return null;
  }
}

async function fetchPage(url) {
  console.log("Page fetch ho raha hai:", url);
  const response = await axios.get(url, {
    headers: {
      "User-Agent": "PoliteScraperBot/1.0 (FlyRank Internship Assignment; contact: muhammadhasnain3031@example.com)"
    }
  });
  return response.data;
}
async function main() {
  const baseUrl = "https://books.toscrape.com";

  await getRobotsRules(baseUrl);

  const allBooks = [];

for (let pageNumber = 1; pageNumber <= 50; pageNumber++) {
        const pageUrl = `${baseUrl}/catalogue/page-${pageNumber}.html`;

    const html = await fetchPage(pageUrl);
    const $ = cheerio.load(html);

    $(".product_pod").each((index, element) => {
      const rawTitle = $(element).find("h3 a").attr("title");
      const rawPrice = $(element).find(".price_color").text();
      const rawAvailability = $(element).find(".instock.availability").text();

      const title = rawTitle.trim();
      const price = parseFloat(rawPrice.replace("£", "").trim());
      const inStock = rawAvailability.trim().toLowerCase().includes("in stock");

      allBooks.push({ title, price, inStock });
    });

    console.log(`Page ${pageNumber} se ${allBooks.length} books ab tak mile.`);

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.log("Total books mile:", allBooks.length);

  fs.writeFileSync("books.json", JSON.stringify(allBooks, null, 2));
  console.log("books.json mein save ho gaya!");
}
main();