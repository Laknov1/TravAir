import React from "react";
import "./AboutUs.css";

const teamMembers = [
  {
    name: "Lakshit Dogra",
    role: "Developer",
    img: "https://media.licdn.com/dms/image/v2/D4D03AQGqnbfmkB05Yw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1694092133915?e=2147483647&v=beta&t=0PfMr743cIgZtF5yjb0WEeY_BDOe5duX54eTFuxWZxk",
  },
  {
    name: "Rahul Murmure",
    role: "Developer",
    img: "https://media.licdn.com/dms/image/v2/D4E03AQGVf466sz3TNA/profile-displayphoto-shrink_200_200/B4EZVDAk97H0Ac-/0/1740585980886?e=2147483647&v=beta&t=DDgV-XyV_B8_Jvx9A7qX8I31PL6ohJ6wqcERjIipB8Y",
  },
  {
    name: "Aditya Bhandare",
    role: "Developer",
    img: "https://via.placeholder.com/150",
  },
  {
    name: "Mahesh Ghule",
    role: "Developer",
    img: "https://media.licdn.com/dms/image/v2/D4D03AQHOE-sL95JHBA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1714304246648?e=2147483647&v=beta&t=YGs7MW8L1zlgAHLpCx2Oh44QW0jV766zE0BQIPUNHb8",
  },
  {
    name: "Kaustubh Joshi",
    role: "Developer",
    img: "https://via.placeholder.com/150",
  },
];

export default function AboutUs() {
  return (
    <div className="about-container">
      <section className="about-section">
        <h1>About Travair</h1>
        <p>
          Travair is your trusted companion for booking flights, tracking
          schedules, and enjoying seamless travel experiences. We are passionate
          about connecting travelers with their destinations in the easiest and
          most affordable way possible.
        </p>
      </section>

      <section className="team-section">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div className="team-card" key={index}>
              <img src={member.img} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
