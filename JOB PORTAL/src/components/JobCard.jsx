function JobCard({ job, saveJob }) {
  return (
    <div className="card">
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <p>{job.salary}</p>

      <button onClick={() => saveJob(job)}>
        Bookmark
      </button>
    </div>
  );
}

export default JobCard;