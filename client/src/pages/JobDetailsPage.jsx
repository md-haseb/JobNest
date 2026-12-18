import "./JobDetailsPage.css";

import { useTrackedJobs } from "../context/TrackedJobsContext.jsx";
import { useLocation, useParams, Link, useNavigate } from "react-router-dom";

import { useSavedJobs } from "../context/SavedJobsContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

import {
  Building2,
  MapPin,
  BriefcaseBusiness,
  CalendarDays,
  Banknote,
  Bookmark,
  ChevronDown,
  CheckCircle,
  Clock,
  XCircle,
  Gift,
} from "lucide-react";

const employmentTypeLabels = {
  FULLTIME: "Full-Time",
  PARTTIME: "Part-Time",
  CONTRACT: "Contract",
  INTERN: "Internship",
};

const trackingStatusConfig = {
  Applied: {
    icon: CheckCircle,
    label: "Applied",
  },
  Interviewed: {
    icon: Clock,
    label: "Interviewed",
  },
  Offered: {
    icon: Gift,
    label: "Offered",
  },
  Rejected: {
    icon: XCircle,
    label: "Rejected",
  },
};

function JobDetailsPage() {
  const location = useLocation();
  const { jobId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const job = location.state?.job;

  const { isJobSaved, toggleSavedJob } = useSavedJobs();

  const { getJobStatus, trackJob } = useTrackedJobs();

  const applicationStatus = getJobStatus(job?.id);

  if (!job) {
    return (
      <main className="job-details-page">
        <p>Job details not available.</p>
      </main>
    );
  }

  const saved = isJobSaved(job.id);

  const handleSaveJob = () => {
    if (!user) {
      navigate("/login", {
        state: {
          from: location.pathname,
          action: "save",
        },
      });
      return;
    }

    toggleSavedJob(job);
  };

  const handleTrackJob = (status) => {
    if (!user) {
      navigate("/login", {
        state: {
          from: location.pathname,
          action: "track",
        },
      });
      return;
    }

    if (status) {
      trackJob(job, status);
    }
  };

  const handleViewApplication = () => {
    if (!user) {
      navigate("/login", {
        state: {
          from: "/track-jobs",
          action: "view-application",
        },
      });
      return;
    }

    navigate("/track-jobs");
  };

  const salary =
    job.salary?.salaryMin != null && job.salary?.salaryMax != null
      ? job.salary.salaryMin === job.salary.salaryMax
        ? job.salary.salaryMin
        : `${job.salary.salaryMin} - ${job.salary.salaryMax}`
      : "Negotiable";

  const locationText = job.location?.city
    ? `${job.location.city}, ${job.location.country || "Bangladesh"}`
    : job.location?.country || "Bangladesh";

  const currentStatus = trackingStatusConfig[applicationStatus];
  const StatusIcon = currentStatus?.icon;

  return (
    <main className="job-details-page">
      <div className="job-details-container">
        {/* Left column */}
        <section className="job-overview">
          <h1>Job Overview</h1>

          <div className="job-overview-header">
            <div className="company-logo">
              {job.companyLogo ? (
                <img src={job.companyLogo} alt={`${job.company} logo`} />
              ) : (
                <Building2 size={30} />
              )}
            </div>

            <div>
              <h2>{job.title}</h2>
              <p>{job.company}</p>

              <div className="job-location">
                <MapPin size={16} />
                <span>{locationText}</span>
              </div>
            </div>
          </div>

          <div className="job-description">
            <h2>About The Job</h2>
            <p>{job.description || "No job description available."}</p>
          </div>
        </section>

        {/* Right column */}
        <aside className="job-sidebar">
          <div className="job-actions">
            {job.applyLink ? (
              <a
                href={job.applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-button"
              >
                Apply Now
              </a>
            ) : (
              <button type="button" className="apply-button" disabled>
                Application Link Unavailable
              </button>
            )}

            <button
              type="button"
              className="save-job-button"
              onClick={handleSaveJob}
              aria-pressed={saved}
            >
              <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
              {saved ? "Saved" : "Save Job"}
            </button>
          </div>

          {/* Track Job Status */}
          <div className="your-job-tracking-status">
            <h2>Track Job Status</h2>

            <div className="track-job-control">
              <div className="track-job-select-wrapper">
                <select
                  id="track-job-status"
                  className="track-job-select"
                  value={applicationStatus}
                  onChange={(e) => handleTrackJob(e.target.value)}
                >
                  <option value="">Select application status</option>
                  <option value="Applied">Applied</option>
                  <option value="Interviewed">Interviewed</option>
                  <option value="Offered">Offered</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <ChevronDown size={18} />
              </div>
            </div>

            <div className="tracking-status-display">
              {currentStatus ? (
                <div className="tracking-status-info">
                  <StatusIcon size={20} />

                  <div>
                    <span>Application Status</span>
                    <p>{currentStatus.label}</p>
                  </div>
                </div>
              ) : (
                <p className="tracking-status-empty">
                  You haven't started tracking this job yet.
                </p>
              )}

              <button
                type="button"
                className="view-application-button"
                onClick={handleViewApplication}
              >
                View Application
              </button>
            </div>
          </div>

          {/* Job Highlights */}
          <div className="job-highlights">
            <h2>Job Highlights</h2>

            <div className="highlight-item">
              <CalendarDays size={18} />
              <div>
                <span>Posted Date</span>
                <p>{job.postedAt || "Not specified"}</p>
              </div>
            </div>

            <div className="highlight-item">
              <BriefcaseBusiness size={18} />
              <div>
                <span>Employment Type</span>
                <p>
                  {employmentTypeLabels[job.employmentType] || "Not specified"}
                </p>
              </div>
            </div>

            <div className="highlight-item">
              <MapPin size={18} />
              <div>
                <span>Workplace Type</span>
                <p>
                  {job.location?.isRemote === true
                    ? "Remote"
                    : job.location?.isRemote === false
                      ? "On-site"
                      : "Not specified"}
                </p>
              </div>
            </div>

            <div className="highlight-item">
              <Banknote size={18} />
              <div>
                <span>Salary</span>
                <p>{salary}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default JobDetailsPage;
