// import "./JobCard.css";
// import { Bookmark, Building2 } from "lucide-react";

// const employmentTypeLabels = {
//   FULLTIME: "Full-Time",
//   PARTTIME: "Part-Time",
//   CONTRACT: "Contract",
//   INTERN: "Internship",
// };

// function JobCard({ job }) {
//   return (
//     <article className="job-card">
//       <div className="job-info">
//         <div className="company-logo">
//           {job.companyLogo ? (
//             <img src={job.companyLogo} alt={`${job.company} logo`} />
//           ) : (
//             <Building2 className="default-company-icon" size={25} />
//           )}
//         </div>

//         <div className="job-details">
//           <h3 className="job-title">{job.title}</h3>

//           <p className="company-name">{job.company}</p>

//           <div className="job-meta">
//             <span>
//               {job.location.city
//                 ? `${job.location.city}, Bangladesh`
//                 : "Bangladesh"}
//             </span>
//             <span>{employmentTypeLabels[job.employmentType] || ""}</span>
//             <span>{job.experienceLevel || ""}</span>
//           </div>
//         </div>
//       </div>

//       <div className="job-extra">
//         <p className="job-salary">
//           {job.salary?.salaryMin != null && job.salary?.salaryMax != null
//             ? job.salary.salaryMin === job.salary.salaryMax
//               ? job.salary.salaryMin
//               : `${job.salary.salaryMin} - ${job.salary.salaryMax}`
//             : "Negotiable"}
//         </p>

//         <p className="job-posted">{job.postedAt}</p>
//       </div>

//       <button className="save-button" aria-label="Save job">
//         <Bookmark size={21} />
//       </button>
//     </article>
//   );
// }

// export default JobCard;

// import "./JobCard.css";

// import { Bookmark, Building2 } from "lucide-react";

// import { useSavedJobs } from "../../context/SavedJobsContext.jsx";

// const employmentTypeLabels = {
//   FULLTIME: "Full-Time",
//   PARTTIME: "Part-Time",
//   CONTRACT: "Contract",
//   INTERN: "Internship",
// };

// function JobCard({ job }) {
//   const { isJobSaved, toggleSavedJob } = useSavedJobs();

//   const saved = isJobSaved(job.id);

//   return (
//     <article className="job-card">
//       <div className="job-info">
//         <div className="company-logo">
//           {job.companyLogo ? (
//             <img src={job.companyLogo} alt={`${job.company} logo`} />
//           ) : (
//             <Building2 className="default-company-icon" size={25} />
//           )}
//         </div>

//         <div className="job-details">
//           <h3 className="job-title">{job.title}</h3>

//           <p className="company-name">{job.company}</p>

//           <div className="job-meta">
//             <span>
//               {job.location.city
//                 ? `${job.location.city}, Bangladesh`
//                 : "Bangladesh"}
//             </span>

//             <span>{employmentTypeLabels[job.employmentType] || ""}</span>

//             <span>{job.experienceLevel || ""}</span>
//           </div>
//         </div>
//       </div>

//       <div className="job-extra">
//         <p className="job-salary">
//           {job.salary?.salaryMin != null && job.salary?.salaryMax != null
//             ? job.salary.salaryMin === job.salary.salaryMax
//               ? job.salary.salaryMin
//               : `${job.salary.salaryMin} - ${job.salary.salaryMax}`
//             : "Negotiable"}
//         </p>

//         <p className="job-posted">{job.postedAt}</p>
//       </div>

//       <button
//         type="button"
//         className={`save-button ${saved ? "saved" : ""}`}
//         aria-label={saved ? "Unsave job" : "Save job"}
//         aria-pressed={saved}
//         onClick={() => toggleSavedJob(job)}
//       >
//         <Bookmark size={21} fill={saved ? "currentColor" : "none"} />
//       </button>
//     </article>
//   );
// }

// export default JobCard;

import "./JobCard.css";

import { Bookmark, Building2 } from "lucide-react";

import { useSavedJobs } from "../../context/SavedJobsContext.jsx";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const employmentTypeLabels = {
  FULLTIME: "Full-Time",
  PARTTIME: "Part-Time",
  CONTRACT: "Contract",
  INTERN: "Internship",
};

function JobCard({ job }) {
  const { isJobSaved, toggleSavedJob } = useSavedJobs();

  const saved = isJobSaved(job.id);

  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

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

  return (
    <article className="job-card">
      <Link
        to={`/jobs/${job.id}`}
        state={{ job }}
        className="job-card-link"
        aria-label={`View details for ${job.title} at ${job.company}`}
      />

      <div className="job-info">
        <div className="company-logo">
          {job.companyLogo ? (
            <img src={job.companyLogo} alt={`${job.company} logo`} />
          ) : (
            <Building2 className="default-company-icon" size={25} />
          )}
        </div>

        <div className="job-details">
          <h3 className="job-title">{job.title}</h3>

          <p className="company-name">{job.company}</p>

          <div className="job-meta">
            <span>
              {job.location.city
                ? `${job.location.city}, Bangladesh`
                : "Bangladesh"}
            </span>

            <span>{employmentTypeLabels[job.employmentType] || ""}</span>

            <span>{job.experienceLevel || ""}</span>
          </div>
        </div>
      </div>

      <div className="job-extra">
        <p className="job-salary">
          {job.salary?.salaryMin != null && job.salary?.salaryMax != null
            ? job.salary.salaryMin === job.salary.salaryMax
              ? job.salary.salaryMin
              : `${job.salary.salaryMin} - ${job.salary.salaryMax}`
            : "Negotiable"}
        </p>

        <p className="job-posted">{job.postedAt}</p>
      </div>

      <button
        type="button"
        className={`save-button ${saved ? "saved" : ""}`}
        aria-label={saved ? "Unsave job" : "Save job"}
        aria-pressed={saved}
        onClick={handleSaveJob}
      >
        <Bookmark size={21} fill={saved ? "currentColor" : "none"} />
      </button>
    </article>
  );
}

export default JobCard;
