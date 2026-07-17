# Polite Scraper

A Node.js web scraper built for the FlyRank AI Internship that respects site rules while collecting data — checks robots.txt, rate-limits requests, and identifies itself with a proper User-Agent.

## Pipeline

fetch → parse → extract → clean → structure

## Features

- Checks `robots.txt` before scraping (treats a 404 as "no restrictions specified")
- Fetches pages with `axios`, parses HTML with `cheerio`
- Extracts book title, price, and stock status from books.toscrape.com
- Cleans raw data into proper types (price as a number, stock as a boolean)
- Handles pagination across multiple pages with a 1-second delay between requests
- Identifies itself via a custom `User-Agent` header
- Saves structured output to `books.json`

## Technologies

- Node.js
- axios
- cheerio

## Run