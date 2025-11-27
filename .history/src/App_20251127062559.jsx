import React from 'react'
import User from './user.jsx'
import Card from './Card.jsx'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 48, // per hour
    location: "Bangalore"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 62,
    location: "Hyderabad"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: 55,
    location: "Delhi"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "4 weeks ago",
    post: "iOS Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 70,
    location: "Bangalore"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "3 days ago",
    post: "Cloud Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 45,
    location: "Noida"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "1 week ago",
    post: "Data Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 75,
    location: "Mumbai"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "6 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: 60,
    location: "Bangalore"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "3 weeks ago",
    post: "ML Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 85,
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "Nvidia",
    datePosted: "9 days ago",
    post: "AI Research Intern",
    tag1: "Part-time",
    tag2: "Internship",
    pay: 32,
    location: "Pune"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfrgGB4Irv_xUPEjp2BJFEwEE2hdMs8x-q4w&s",
    companyName: "Adobe",
    datePosted: "7 days ago",
    post: "UX Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 40,
    location: "Gurugram"
  }
];
   
   console.log(jobOpenings);

  return (
    <div className="parent">
      {jobOpenings.map(function(cbcb, idx){
        
        return <div key={idx}>
        <Card company={cbcb.companyName} post={cbcb.post} tag1={cbcb.tag1} tag2={cbcb.tag2} brandLogo={cbcb.brandLogo} pay={cbcb.pay} datePosted={cbcb.datePosted}/>
        </div>
      })}

    </div>
  )
}

export default App


