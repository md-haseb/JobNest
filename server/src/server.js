require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;
const normalizeJob = require("./utils/normalizeJob");

const jobsCache = new Map();

const CACHE_DURATION = 3 * 60 * 60 * 1000; // 3 hours

// Enable CORS for your React frontend
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/jobs", async (req, res) => {
  try {
    // Get the cursor from the frontend
    const cursor = req.query.cursor || null;

    // Create a separate cache key for each batch
    const cacheKey = cursor || "first";

    // Check whether this batch already exists in cache
    const cachedData = jobsCache.get(cacheKey);

    if (cachedData && Date.now() < cachedData.expiresAt) {
      console.log("Serving jobs from cache");

      return res.json({
        message: "Jobs fetched from cache",
        jobs: cachedData.jobs,
        nextCursor: cachedData.nextCursor,
      });
    }

    console.log("Fetching jobs from JSearch...");

    const url = new URL("https://api.openwebninja.com/jsearch/search-v2");

    url.searchParams.append("query", "developer jobs in Bangladesh");
    url.searchParams.append("country", "bd");

    // Fetch 3 pages (approximately 30 jobs)
    url.searchParams.append("num_pages", "3");

    // Send cursor when requesting the next batch
    if (cursor) {
      url.searchParams.append("cursor", cursor);
    }

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "X-API-Key": process.env.JSEARCH_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`JSearch API error: ${response.status}`);
    }

    const data = await response.json();

    // Normalize all fetched jobs
    const normalizedJobs = data.data.jobs.map(normalizeJob);

    // Get the cursor for the next batch
    const nextCursor = data.data.cursor || null;

    // Create a new cache entry
    const cacheData = {
      jobs: normalizedJobs,
      nextCursor,
      expiresAt: Date.now() + CACHE_DURATION,
    };

    // Store this batch in cache
    jobsCache.set(cacheKey, cacheData);

    console.log(`Jobs cache updated: ${normalizedJobs.length} jobs`);

    return res.json({
      message: "Jobs fetched successfully!",
      jobs: normalizedJobs,
      nextCursor,
    });
  } catch (error) {
    console.error("Failed to fetch jobs:", error);

    return res.status(500).json({
      message: "Failed to fetch jobs",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
