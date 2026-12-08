import "./TrackJobsMain.css";

import { useState } from "react";
import { useTrackedJobs } from "../context/TrackedJobsContext.jsx";

import {
  Send,
  Users,
  Gift,
  XCircle,
  MapPin,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  Trash2,
  ChevronDown,
  ClipboardList,
} from "lucide-react";

const statusOptions = ["Applied", "Interviewed", "Offered", "Rejected"];

const statusConfig = {
  Applied: {
    icon: Send,
    className: "applied",
  },
  Interviewed: {
    icon: Users,
    className: "interviewed",
  },
  Offered: {
    icon: Gift,
    className: "offered",
  },
  Rejected: {
    icon: XCircle,
    className: "rejected",
  },
};

const filters = ["All", ...statusOptions];

function formatDate(date) {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function TrackJobsMain() {
  const { trackedJobs, updateJobStatus, removeTrackedJob } = useTrackedJobs();

  const [activeFilter, setActiveFilter] = useState("All");

  const statusCounts = {
    Applied: trackedJobs.filter((job) => job.status === "Applied").length,
    Interviewed: trackedJobs.filter((job) => job.status === "Interviewed")
      .length,
    Offered: trackedJobs.filter((job) => job.status === "Offered").length,
    Rejected: trackedJobs.filter((job) => job.status === "Rejected").length,
  };

  const summaryCards = [
    {
      label: "Applied",
      count: statusCounts.Applied,
      icon: Send,
      className: "applied",
    },
    {
      label: "Interviewed",
      count: statusCounts.Interviewed,
      icon: Users,
      className: "interviewed",
    },
    {
      label: "Offered",
      count: statusCounts.Offered,
      icon: Gift,
      className: "offered",
    },
    {
      label: "Rejected",
      count: statusCounts.Rejected,
      icon: XCircle,
      className: "rejected",
    },
  ];

  const filteredJobs =
    activeFilter === "All"
      ? trackedJobs
      : trackedJobs.filter((job) => job.status === activeFilter);

  const handleStatusChange = (jobId, status) => {
    updateJobStatus(jobId, status);
  };

  const handleRemoveJob = (jobId) => {
    removeTrackedJob(jobId);
  };

  return (
    <main className="track-jobs-page">
      <div className="track-jobs-container">
        {/* Page Header */}
        <header className="track-jobs-header">
          <h1>Track Jobs</h1>
          <p>Monitor your job applications and track your progress.</p>
        </header>

        {/* Application Summary */}
        <section className="application-summary">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                className={`summary-card ${card.className}`}
                key={card.label}
              >
                <div className="summary-card-top">
                  <span>{card.label}</span>
                  <Icon size={20} />
                </div>

                <h2>{card.count}</h2>
              </div>
            );
          })}
        </section>

        {/* My Applications */}
        <section className="my-applications">
          <div className="applications-header">
            <div>
              <h2>My Applications</h2>
              <p>
                {trackedJobs.length}{" "}
                {trackedJobs.length === 1 ? "application" : "applications"}{" "}
                tracked
              </p>
            </div>
          </div>

          {/* Application Filters */}
          <div className="application-filters">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`filter-button ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                {filter !== "All" && <span>{statusCounts[filter]}</span>}
                {filter === "All" && <span>{trackedJobs.length}</span>}
              </button>
            ))}
          </div>

          {/* Application List */}
          {filteredJobs.length > 0 ? (
            <div className="tracked-jobs-list">
              {filteredJobs.map((job) => {
                const status = statusConfig[job.status];
                const StatusIcon = status?.icon;

                const locationText = job.location?.city
                  ? `${job.location.city}, ${
                      job.location.country || "Bangladesh"
                    }`
                  : job.location?.country || "Bangladesh";

                return (
                  <article className="tracked-job-card" key={job.id}>
                    <div className="tracked-job-main">
                      <div className="tracked-job-company-logo">
                        {job.companyLogo ? (
                          <img
                            src={job.companyLogo}
                            alt={`${job.company} logo`}
                          />
                        ) : (
                          <Building2 size={26} />
                        )}
                      </div>

                      <div className="tracked-job-info">
                        <h3>{job.title}</h3>
                        <p className="tracked-job-company">{job.company}</p>

                        <div className="tracked-job-meta">
                          <span>
                            <MapPin size={15} />
                            {locationText}
                          </span>

                          <span>
                            <BriefcaseBusiness size={15} />
                            {job.employmentType || "Not specified"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="tracked-job-details">
                      <div className="tracked-job-status">
                        <span>Application Status</span>

                        <div
                          className={`status-badge ${status?.className || ""}`}
                        >
                          {StatusIcon && <StatusIcon size={15} />}
                          {job.status}
                        </div>
                      </div>

                      <div className="tracked-job-date">
                        <CalendarDays size={16} />
                        <span>Updated: {formatDate(job.updatedAt)}</span>
                      </div>

                      <div className="tracked-job-actions">
                        <div className="status-select-wrapper">
                          <select
                            aria-label={`Update status for ${job.title}`}
                            value={job.status}
                            onChange={(e) =>
                              handleStatusChange(job.id, e.target.value)
                            }
                          >
                            {statusOptions.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>

                          <ChevronDown size={16} />
                        </div>

                        <button
                          type="button"
                          className="remove-tracked-job"
                          aria-label={`Remove ${job.title} from tracked jobs`}
                          title="Remove application"
                          onClick={() => handleRemoveJob(job.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="track-jobs-empty">
              <div className="empty-icon">
                <ClipboardList size={32} />
              </div>

              <h3>
                {activeFilter === "All"
                  ? "No tracked applications yet"
                  : `No ${activeFilter.toLowerCase()} applications`}
              </h3>

              <p>
                {activeFilter === "All"
                  ? "Start tracking your job applications from the job details page."
                  : `You don't have any applications with the ${activeFilter.toLowerCase()} status.`}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default TrackJobsMain;
