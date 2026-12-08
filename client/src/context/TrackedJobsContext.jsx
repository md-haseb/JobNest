import { createContext, useContext, useState } from "react";

const TrackedJobsContext = createContext(null);

const STORAGE_KEY = "jobnest-tracked-jobs";

function getStoredJobs() {
  try {
    const storedJobs = localStorage.getItem(STORAGE_KEY);
    return storedJobs ? JSON.parse(storedJobs) : [];
  } catch {
    return [];
  }
}

export function TrackedJobsProvider({ children }) {
  const [trackedJobs, setTrackedJobs] = useState(getStoredJobs);

  const saveTrackedJobs = (updatedJobs) => {
    setTrackedJobs(updatedJobs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedJobs));
  };

  // Add a job or update its existing status
  const trackJob = (job, status) => {
    const existingJob = trackedJobs.find(
      (trackedJob) => trackedJob.id === job.id,
    );

    const now = new Date().toISOString();

    const updatedJob = {
      ...job,
      status,
      trackedAt: existingJob?.trackedAt || now,
      updatedAt: now,
    };

    const updatedJobs = existingJob
      ? trackedJobs.map((trackedJob) =>
          trackedJob.id === job.id ? updatedJob : trackedJob,
        )
      : [...trackedJobs, updatedJob];

    saveTrackedJobs(updatedJobs);
  };

  const updateJobStatus = (jobId, status) => {
    const updatedJobs = trackedJobs.map((job) =>
      job.id === jobId
        ? { ...job, status, updatedAt: new Date().toISOString() }
        : job,
    );

    saveTrackedJobs(updatedJobs);
  };

  const removeTrackedJob = (jobId) => {
    const updatedJobs = trackedJobs.filter((job) => job.id !== jobId);
    saveTrackedJobs(updatedJobs);
  };

  const getJobStatus = (jobId) => {
    return trackedJobs.find((job) => job.id === jobId)?.status || "";
  };

  return (
    <TrackedJobsContext.Provider
      value={{
        trackedJobs,
        trackJob,
        updateJobStatus,
        removeTrackedJob,
        getJobStatus,
      }}
    >
      {children}
    </TrackedJobsContext.Provider>
  );
}

export function useTrackedJobs() {
  const context = useContext(TrackedJobsContext);

  if (!context) {
    throw new Error("useTrackedJobs must be used within a TrackedJobsProvider");
  }

  return context;
}
