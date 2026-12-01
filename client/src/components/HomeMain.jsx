import "./HomeMain.css";
import { SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchJobs } from "../services/jobsService.js";
import SkeletonJobCard from "./SkeletonJobCard";
import JobCard from "./JobCard/JobCard.jsx";

function HomeMain() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [nextCursor, setNextCursor] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState("");

  const [visibleCount, setVisibleCount] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  const [selectedEmploymentTypes, setSelectedEmploymentTypes] = useState([]);
  const [appliedEmploymentTypes, setAppliedEmploymentTypes] = useState([]);

  const [selectedExperienceLevels, setSelectedExperienceLevels] = useState([]);
  const [appliedExperienceLevels, setAppliedExperienceLevels] = useState([]);

  const [selectedMinSalary, setSelectedMinSalary] = useState("");
  const [selectedMaxSalary, setSelectedMaxSalary] = useState("");
  const [salaryError, setSalaryError] = useState("");

  const [appliedMinSalary, setAppliedMinSalary] = useState("");
  const [appliedMaxSalary, setAppliedMaxSalary] = useState("");

  const [selectedDatePosted, setSelectedDatePosted] = useState("all");
  const [appliedDatePosted, setAppliedDatePosted] = useState("all");

  const [selectedLocation, setSelectedLocation] = useState("");
  const [appliedLocation, setAppliedLocation] = useState("");

  const [sortBy, setSortBy] = useState("newest");

  //handle employment type filter
  const handleEmploymentTypeChange = (e) => {
    const { checked, value } = e.target;

    if (checked) {
      setSelectedEmploymentTypes((prev) => [...prev, value]);
    } else {
      setSelectedEmploymentTypes((prev) =>
        prev.filter((type) => type !== value),
      );
    }
  };

  // Handle experience level filter
  const handleExperienceLevelChange = (e) => {
    const { checked, value } = e.target;

    if (checked) {
      setSelectedExperienceLevels((prev) => [...prev, value]);
    } else {
      setSelectedExperienceLevels((prev) =>
        prev.filter((level) => level !== value),
      );
    }
  };

  // Search button handler
  function handleSearch(e) {
    e.preventDefault();
    setActiveSearch(searchTerm.trim());
    setVisibleCount(10);
  }

  function handleClearSearch() {
    setSearchTerm("");
    setActiveSearch("");
    setVisibleCount(10);
  }

  const filteredJobs = jobs.filter((job) => {
    const searchContent = `
    ${job.title}
    ${job.company}
  `.toLowerCase();

    const matchesSearch = searchContent.includes(activeSearch.toLowerCase());

    const matchesEmploymentType =
      appliedEmploymentTypes.length === 0 ||
      appliedEmploymentTypes.includes(job.employmentType);

    const matchesExperienceLevel =
      appliedExperienceLevels.length === 0 ||
      appliedExperienceLevels.includes(job.experienceLevel);

    const matchesDatePosted = isWithinDatePostedRange(
      job.postedAtUTC,
      appliedDatePosted,
    );

    const matchesLocation =
      !appliedLocation ||
      (appliedLocation === "Remote"
        ? job.location?.isRemote === true
        : (
            cityAliases[appliedLocation] || [appliedLocation.toLowerCase()]
          ).some((city) => job.location?.city?.toLowerCase().includes(city)));

    const matchesSalary =
      (!appliedMinSalary && !appliedMaxSalary) ||
      (job.salary?.salaryMin != null &&
        job.salary?.salaryMax != null &&
        (!appliedMinSalary ||
          job.salary.salaryMax >= Number(appliedMinSalary)) &&
        (!appliedMaxSalary ||
          job.salary.salaryMin <= Number(appliedMaxSalary)));

    return (
      matchesSearch &&
      matchesEmploymentType &&
      matchesExperienceLevel &&
      matchesSalary &&
      matchesDatePosted &&
      matchesLocation
    );
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return getPostedTime(a) - getPostedTime(b);

      case "relevance":
        if (!activeSearch.trim()) {
          return getPostedTime(b) - getPostedTime(a);
        }

        return (
          getRelevanceScore(b, activeSearch) -
          getRelevanceScore(a, activeSearch)
        );

      case "newest":
      default:
        return getPostedTime(b) - getPostedTime(a);
    }
  });

  const visibleJobs = sortedJobs.slice(0, visibleCount);

  const handleApplyFilters = () => {
    if (
      (selectedMinSalary && Number(selectedMinSalary) < 0) ||
      (selectedMaxSalary && Number(selectedMaxSalary) < 0)
    ) {
      setSalaryError("Salary cannot be negative.");
      return;
    }

    if (
      selectedMinSalary &&
      selectedMaxSalary &&
      Number(selectedMinSalary) > Number(selectedMaxSalary)
    ) {
      setSalaryError("Minimum salary cannot exceed maximum salary.");
      return;
    }

    setSalaryError("");

    setAppliedEmploymentTypes(selectedEmploymentTypes);
    setAppliedExperienceLevels(selectedExperienceLevels);

    setAppliedMinSalary(selectedMinSalary);
    setAppliedMaxSalary(selectedMaxSalary);

    setAppliedDatePosted(selectedDatePosted);
    setAppliedLocation(selectedLocation);

    setVisibleCount(10);
  };

  const handleClearFilters = () => {
    setSelectedEmploymentTypes([]);
    setAppliedEmploymentTypes([]);

    setSelectedExperienceLevels([]);
    setAppliedExperienceLevels([]);

    setSelectedMinSalary("");
    setSelectedMaxSalary("");

    setAppliedMinSalary("");
    setAppliedMaxSalary("");

    setSelectedDatePosted("all");
    setAppliedDatePosted("all");

    setSelectedLocation("");
    setAppliedLocation("");

    setSalaryError("");

    setVisibleCount(10);
  };

  const handleLoadMore = async () => {
    // Check whether more fetched jobs are already available
    if (visibleCount < sortedJobs.length) {
      setVisibleCount((prev) => prev + 10);
      return;
    }

    // No more batches available
    if (!nextCursor || loadingMore) return;

    try {
      setLoadingMore(true);
      setLoadMoreError("");

      // Fetch the next batch using the cursor
      const data = await fetchJobs(nextCursor);

      // Add newly fetched jobs to existing jobs
      setJobs((prevJobs) => [...prevJobs, ...data.jobs]);

      // Store the cursor for the following batch
      setNextCursor(data.nextCursor);

      // Display 10 more jobs
      setVisibleCount((prev) => prev + 10);
    } catch (error) {
      setLoadMoreError(error.message);
    } finally {
      setLoadingMore(false);
    }
  };

  // useEffect(() => {
  //   async function loadJobs() {
  //     try {
  //       const data = await fetchJobs();
  //       console.log(data);

  //       setJobs(data);
  //     } catch (error) {
  //       setError(error.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }

  //   loadJobs();
  // }, []);

  useEffect(() => {
    async function loadJobs() {
      try {
        const data = await fetchJobs();

        setJobs(data.jobs);
        setNextCursor(data.nextCursor);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadJobs();
  }, []);

  return (
    <main id="jobnest-main-container">
      <section id="filter-container" aria-labelledby="filter-heading">
        <div className="filter-header-container">
          <div className="filter-icon-and-text">
            <SlidersHorizontal size={18} />
            <h2 id="filter-heading">Filters</h2>
          </div>

          <button
            type="button"
            className="filter-clear-btn"
            onClick={handleClearFilters}
          >
            Clear All
          </button>
        </div>
        <div className="filter-options-container">
          {/* Employment Type */}
          <div className="filter-group">
            <h3>Employment Type</h3>

            <label className="filter-option">
              <input
                type="checkbox"
                value="FULLTIME"
                checked={selectedEmploymentTypes.includes("FULLTIME")}
                onChange={handleEmploymentTypeChange}
              />
              <span>Full Time</span>
            </label>

            <label className="filter-option">
              <input
                type="checkbox"
                value="PARTTIME"
                checked={selectedEmploymentTypes.includes("PARTTIME")}
                onChange={handleEmploymentTypeChange}
              />
              <span>Part Time</span>
            </label>

            <label className="filter-option">
              <input
                type="checkbox"
                value="CONTRACT"
                checked={selectedEmploymentTypes.includes("CONTRACT")}
                onChange={handleEmploymentTypeChange}
              />
              <span>Contract</span>
            </label>

            <label className="filter-option">
              <input
                type="checkbox"
                value="INTERN"
                checked={selectedEmploymentTypes.includes("INTERN")}
                onChange={handleEmploymentTypeChange}
              />
              <span>Internship</span>
            </label>
          </div>

          {/* Experience Level */}
          <div className="filter-group">
            <h3>Experience Level</h3>

            <label className="filter-option">
              <input
                type="checkbox"
                value="entry-level"
                checked={selectedExperienceLevels.includes("entry-level")}
                onChange={handleExperienceLevelChange}
              />
              <span>Entry Level</span>
            </label>

            <label className="filter-option">
              <input
                type="checkbox"
                value="junior"
                checked={selectedExperienceLevels.includes("junior")}
                onChange={handleExperienceLevelChange}
              />
              <span>Junior</span>
            </label>

            <label className="filter-option">
              <input
                type="checkbox"
                value="mid-level"
                checked={selectedExperienceLevels.includes("mid-level")}
                onChange={handleExperienceLevelChange}
              />
              <span>Mid Level</span>
            </label>

            <label className="filter-option">
              <input
                type="checkbox"
                value="senior"
                checked={selectedExperienceLevels.includes("senior")}
                onChange={handleExperienceLevelChange}
              />
              <span>Senior</span>
            </label>
          </div>

          {/* Location Dropdown */}
          <div className="filter-group">
            <h3>Location</h3>

            <select
              id="job-location"
              name="location"
              className="filter-select"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              <option value="">Select location</option>
              <option value="Barisal">Barisal</option>
              <option value="Chittagong">Chittagong</option>
              <option value="Dhaka">Dhaka</option>
              <option value="Khulna">Khulna</option>
              <option value="Mymensingh">Mymensingh</option>
              <option value="Rajshahi">Rajshahi</option>
              <option value="Rangpur">Rangpur</option>
              <option value="Sylhet">Sylhet</option>
              <option value="Remote">Remote</option>
            </select>
          </div>

          {/* Date Posted Dropdown */}
          <div className="filter-group">
            <h3>Date Posted</h3>

            <select
              id="date-posted"
              name="datePosted"
              className="filter-select"
              value={selectedDatePosted}
              onChange={(e) => setSelectedDatePosted(e.target.value)}
            >
              <option value="all">Any time</option>
              <option value="today">Past 24 hours</option>
              <option value="3days">Past 3 days</option>
              <option value="week">Past week</option>
              <option value="month">Past month</option>
            </select>
          </div>

          {/* Salary Range */}
          <div className="filter-group">
            <h3>Salary Range (৳/month)</h3>

            <div className="filter-salary-inputs">
              <input
                type="number"
                name="minSalary"
                placeholder="Minimum"
                min="0"
                className="filter-input"
                value={selectedMinSalary}
                onChange={(e) => {
                  setSelectedMinSalary(e.target.value);
                  setSalaryError("");
                }}
              />

              <input
                type="number"
                name="maxSalary"
                placeholder="Maximum"
                min="0"
                className="filter-input"
                value={selectedMaxSalary}
                onChange={(e) => {
                  setSelectedMaxSalary(e.target.value);
                  setSalaryError("");
                }}
              />
            </div>
            {salaryError && (
              <p className="salary-error" role="alert">
                {salaryError}
              </p>
            )}
          </div>

          {/* apply filter button */}
          <div className="filter-actions">
            <button
              type="button"
              className="filter-apply-btn"
              onClick={handleApplyFilters}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </section>

      <section id="search-and-job-listing-container">
        {/* 1. Search bar container */}
        <div className="job-search-container">
          <h1>Find Your Next Tech Job</h1>
          <p>
            Discover developer and technology opportunities across Bangladesh.
          </p>

          <form className="job-search-form" onSubmit={handleSearch}>
            <div className="search-input-wrapper">
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search jobs..."
              />

              {searchTerm && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <button type="submit">Search</button>
          </form>
        </div>

        {/* 2. Results toolbar */}
        <div className="job-results-toolbar">
          <p className="job-results-count">
            {loading ? "Loading jobs..." : `Showing ${sortedJobs.length} jobs`}
          </p>

          <div className="job-sort-container">
            <label htmlFor="job-sort">Sort by</label>
            <select
              id="job-sort"
              name="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="relevance">Relevance</option>
            </select>
          </div>
        </div>

        {/* 3. Job listings */}
        <div id="job-listings-container">
          {loading &&
            Array.from({ length: 6 }).map((_, index) => (
              <SkeletonJobCard key={index} />
            ))}

          {error && <p>{error}</p>}

          {!loading && !error && sortedJobs.length === 0 && (
            <p>No jobs found.</p>
          )}

          {!loading &&
            !error &&
            visibleJobs.map((job) => <JobCard key={job.id} job={job} />)}
        </div>

        {/* 4. Load more jobs */}
        {!loading &&
          !error &&
          (visibleCount < sortedJobs.length || nextCursor) && (
            <div className="load-more-container">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={loadingMore}
              >
                {loadingMore ? "Loading..." : "Load More Jobs"}
              </button>

              {loadMoreError && <p role="alert">{loadMoreError}</p>}
            </div>
          )}
      </section>
    </main>
  );
}

function getRelevanceScore(job, searchTerm) {
  const query = searchTerm.trim().toLowerCase();

  const title = job.title.toLowerCase();
  const company = job.company.toLowerCase();

  if (!query) return 0;

  if (title === query) return 3;

  if (title.includes(query)) return 2;

  if (company.includes(query)) return 1;

  return 0;
}

function getPostedTime(job) {
  const time = new Date(job.postedAtUTC).getTime();

  return Number.isFinite(time) ? time : 0;
}

const datePostedRanges = {
  today: 24 * 60 * 60 * 1000,
  "3days": 3 * 24 * 60 * 60 * 1000,
  week: 7 * 24 * 60 * 60 * 1000,
  month: 30 * 24 * 60 * 60 * 1000,
};

function isWithinDatePostedRange(postedAt, range) {
  if (range === "all") return true;

  if (!postedAt || !datePostedRanges[range]) return false;

  const postedTime = new Date(postedAt).getTime();
  const age = Date.now() - postedTime;

  return (
    Number.isFinite(postedTime) && age >= 0 && age <= datePostedRanges[range]
  );
}

const cityAliases = {
  Barisal: ["barisal", "barishal"],
  Chittagong: ["chittagong", "chattogram"],
};

export default HomeMain;
