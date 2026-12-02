// import SavedJobsMain from "../components/SavedJobsMain.jsx";

// function SavedJobs() {
//   return <SavedJobsMain />;
// }

// export default SavedJobs;

import { Bookmark, BriefcaseBusiness, Search } from "lucide-react";
import { Link } from "react-router-dom";

import JobCard from "../components/JobCard/JobCard.jsx";
import { useSavedJobs } from "../context/SavedJobsContext.jsx";

import "./SavedJobsPage.css";

function SavedJobs() {
  const { savedJobs } = useSavedJobs();

  return (
    <main className="saved-jobs-page">
      <div className="saved-jobs-container">
        {/* Page Header */}
        <div className="saved-jobs-header">
          <div>
            <h1>Saved Jobs</h1>
            <p>Keep track of the opportunities you're interested in.</p>
          </div>

          <div className="saved-jobs-count">
            <Bookmark size={17} />
            <span>
              {savedJobs.length} {savedJobs.length === 1 ? "Job" : "Jobs"} Saved
            </span>
          </div>
        </div>

        {/* Saved Jobs Content */}
        {savedJobs.length === 0 ? (
          <div className="saved-jobs-empty">
            <div className="empty-icon-wrapper">
              <BriefcaseBusiness size={34} />
              <div className="empty-bookmark-icon">
                <Bookmark size={18} />
              </div>
            </div>

            <h2>No saved jobs yet</h2>

            <p>
              You haven't saved any jobs yet. Explore available opportunities
              and bookmark the ones you'd like to revisit later.
            </p>

            <Link to="/" className="browse-jobs-btn">
              <Search size={17} />
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="saved-jobs-content">
            <div className="saved-jobs-section-header">
              <h2>Your Bookmarked Opportunities</h2>
              <span>{savedJobs.length} results</span>
            </div>

            <div className="saved-jobs-list">
              {savedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default SavedJobs;
