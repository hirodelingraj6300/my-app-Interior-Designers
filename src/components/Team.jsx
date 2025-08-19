import React from "react";


const TeamSection = () => {
  const team = [
    {
      name: "Amit Sharma",
      role: "Architect",
      image: "/img2/img_men_03.jpg",
    },
    {
      name: "Priya Verma",
      role: "Interior Designer",
      image: "/img2/img_women_01.avif",
    },
    {
      name: "Priya Verma",
      role: "Interior Designer",
      image: "/img2/img_women_02.avif",
    },
  ];

  return (
    <section id="team" className="container my-5">
      <h2 className="text-center mb-4">Our Team</h2>
      <div className="row justify-content-center">
        {team.map((member, index) => (
          <div key={index} className="col-md-4 col-sm-6 mb-4">
            <div className="team-card">
              <img src={member.image} alt={member.name} className="team-img" />
              <h5 className="team-name">{member.name}</h5>
              <p className="team-role">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
