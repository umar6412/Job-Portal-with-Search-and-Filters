function JobDetails({ job }) {
  if (!job) return <p>Select a Job</p>;

  return (
    <div className="details">
      <h2>{job.title}</h2>
      <p>Company: {job.company}</p>
      <p>Location: {job.location}</p>
      <p>Salary: {job.salary}</p>
      <p>{job.description}</p>
    </div>
  );
}

export default JobDetails;