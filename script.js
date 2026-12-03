/**
 * Practice: Play with event listeners
 */
//create a description for each button
const workinfo = {
  "Research & Development":
    "I consider my skill set a service toolkit to contribute to projects and build on existing solutions. They include technical skills like Python, data analysis, and genomic data interpretation, and non-technical skills like problem-solving and developing solutions from first principles. I've had the privilege to serve by participating in BioHackathons, contributing to open-source projects, and developing open-source software.",
  "Writing & Documentation":
    "I write to make knowledge accessible and technology easier to use. I enjoy making complex research engaging and giving structure and flow to the delivery of information, so that fewer people feel alienated from such concepts. I do this through plain language writing for non-specialist audiences, software documentation for biomedical software, and educational content on websites and social media platforms.",
  "Education & Community":
    "Similar to writing, but equally about sharing opportunities as it is about sharing knowledge. Through technical training, mentoring, science outreach and community volunteering, I help people develop skills, discover opportunities and connect with others. It's a sweet challenge for my introverted brain, and I like knowing that I'm actively contributing to a community I identify with as opposed to being a passive member.",
};

//create a variable to store interactive buttons
const buttons = document.querySelectorAll(".work-button");

// console.log("interactive buttons", buttons);

const descriptions = document.querySelector("#work-description");

// console.log(descriptions);

// link featured projects to explored work
const projectButtons = document.querySelectorAll(".project-button");

// record each button click
buttons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    const selectedWork = event.target.textContent;
    descriptions.textContent = workinfo[selectedWork];

    buttons.forEach(function (button) {
      button.classList.remove("active");
    });
    button.classList.add("active");

    projectButtons.forEach(function (project) {
      project.classList.remove("highlight");

      if (project.dataset.category === selectedWork) {
        project.classList.add("highlight");
      }
    });
  });
});
