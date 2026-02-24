import Card from "./components/Card"


const App = () => {
  const jobs = [
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      post: "Software Engineer",
      datePosted: "2 days ago",
      location: "Bangalore, India",
      pay: "₹2500 per hour",
      tag1: "Full Time",
      tag2: "Senior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      post: "Backend Developer",
      datePosted: "5 days ago",
      location: "Hyderabad, India",
      pay: "₹2200 per hour",
      tag1: "Full Time",
      tag2: "Junior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      post: "Cloud Engineer",
      datePosted: "1 day ago",
      location: "Noida, India",
      pay: "₹2600 per hour",
      tag1: "Part Time",
      tag2: "Senior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      post: "iOS Developer",
      datePosted: "3 days ago",
      location: "Mumbai, India",
      pay: "₹3000 per hour",
      tag1: "Full Time",
      tag2: "Senior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      post: "Frontend Engineer",
      datePosted: "6 days ago",
      location: "Gurgaon, India",
      pay: "₹2400 per hour",
      tag1: "Part Time",
      tag2: "Junior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/ibm.com",
      companyName: "IBM",
      post: "System Engineer",
      datePosted: "4 days ago",
      location: "Pune, India",
      pay: "₹1800 per hour",
      tag1: "Full Time",
      tag2: "Junior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/oracle.com",
      companyName: "Oracle",
      post: "Database Administrator",
      datePosted: "7 days ago",
      location: "Bangalore, India",
      pay: "₹2100 per hour",
      tag1: "Full Time",
      tag2: "Senior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/adobe.com",
      companyName: "Adobe",
      post: "UI/UX Developer",
      datePosted: "8 days ago",
      location: "Noida, India",
      pay: "₹2300 per hour",
      tag1: "Part Time",
      tag2: "Junior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      post: "Machine Learning Engineer",
      datePosted: "1 week ago",
      location: "Mumbai, India",
      pay: "₹2800 per hour",
      tag1: "Full Time",
      tag2: "Senior Level"
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      post: "Automation Engineer",
      datePosted: "9 days ago",
      location: "Hyderabad, India",
      pay: "₹2700 per hour",
      tag1: "Full Time",
      tag2: "Junior Level"
    }
  ];


  return (
    <div className="parent">
      {jobs.map((job, index) => (
        <div key={index}>

      <Card
        
        img={job.brandlogo}
        company={job.companyName}
        post={job.post}
        time={job.datePosted}
        tag1={job.tag1}
        tag2={job.tag2}
        pay={job.pay}
        location={job.location}
      />
      </div>
    ))}
    </div>
  )
}

export default App
