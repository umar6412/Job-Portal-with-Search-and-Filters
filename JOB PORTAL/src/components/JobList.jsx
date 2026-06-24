import JobCard from "./JobCard";

function JobList({ jobs, saveJob }) {
  return (
    <>
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          saveJob={saveJob}
        />
      ))}
    </>
  );
}

export default JobList;