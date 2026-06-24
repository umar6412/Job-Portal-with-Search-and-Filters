import { useState } from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import JobList from "./components/JobList";
import SavedJobs from "./components/SavedJobs";
import Footer from "./components/Footer";

function App() {
  const jobsData = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "ABC Tech",
      location: "Chennai",
      salary: "5 LPA",
      description: "React Developer"
    },
    {
      id: 2,
      title: "Python Developer",
      company: "XYZ Solutions",
      location: "Bangalore",
      salary: "7 LPA",
      description: "Flask Developer"
    }
  ];

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);

  const saveJob = (job) => {
    if (!savedJobs.find((j) => j.id === job.id)) {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const filteredJobs = jobsData.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (location === "" || job.location === location)
  );

  return (
    <>
      <Header />
      <Navbar />

      <div className="container">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterPanel
          location={location}
          setLocation={setLocation}
        />

        <JobList
          jobs={filteredJobs}
          saveJob={saveJob}
        />

        <SavedJobs savedJobs={savedJobs} />
      </div>

      <Footer />
    </>
  );
}

export default App;