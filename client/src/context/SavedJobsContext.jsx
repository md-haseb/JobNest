import { createContext, useContext, useEffect, useState } from "react";

const SavedJobsContext = createContext(null);

const STORAGE_KEY = "jobnest-saved-jobs";

export function SavedJobsProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState(() => {
    const storedJobs = localStorage.getItem(STORAGE_KEY);

    return storedJobs ? JSON.parse(storedJobs) : [];
  });

  // Persist saved jobs whenever the state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedJobs));
  }, [savedJobs]);

  // Check whether a job is already saved
  const isJobSaved = (jobId) => {
    return savedJobs.some((job) => job.id === jobId);
  };

  // Save or unsave a job
  const toggleSavedJob = (job) => {
    setSavedJobs((prevJobs) => {
      const alreadySaved = prevJobs.some((savedJob) => savedJob.id === job.id);

      if (alreadySaved) {
        return prevJobs.filter((savedJob) => savedJob.id !== job.id);
      }

      return [...prevJobs, job];
    });
  };

  // Remove a job from saved jobs
  const removeSavedJob = (jobId) => {
    setSavedJobs((prevJobs) => prevJobs.filter((job) => job.id !== jobId));
  };

  return (
    <SavedJobsContext.Provider
      value={{
        savedJobs,
        isJobSaved,
        toggleSavedJob,
        removeSavedJob,
      }}
    >
      {children}
    </SavedJobsContext.Provider>
  );
}

// Custom hook
export function useSavedJobs() {
  const context = useContext(SavedJobsContext);

  if (!context) {
    throw new Error("useSavedJobs must be used within SavedJobsProvider");
  }

  return context;
}
