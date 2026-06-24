function SavedJobs({ savedJobs }) {
  return (
    <div>
      <h2>Saved Jobs</h2>

      {savedJobs.map((job) => (
        <div key={job.id}>
          {job.title}
        </div>
      ))}
    </div>
  );
}

export default SavedJobs;