// FOOTER

const body = document.body;
const newFooter = document.createElement("footer");
body.appendChild(newFooter);

const today = new Date();
const thisYear = today.getFullYear();

const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `\u00A9 Amanda Schiefen ${thisYear}`;
footer.appendChild(copyright);

// SKILLS

const skills = ["HTML", "CSS", "JavaScript"];

const skillsSection = document.getElementById("skills");
const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}

// MESSAGE FORM

const messageForm = document.querySelector('form[name="leave_message"]');

// function every time the form is submitted
messageForm.addEventListener("submit", (event) => {
    event.preventDefault();

const usersName = event.target.usersName.value;
const usersEmail = event.target.usersEmail.value;
const usersMessage = event.target.usersMessage.value;

console.log(usersName, usersEmail, usersMessage);

const messageSection = document.querySelector("#messages");
const messageList = messageSection.querySelector("ul");

const newMessage = document.createElement("li");

const authorLink = document.createElement("a");
authorLink.href = `mailto:${usersEmail}`;
authorLink.textContent = usersName;

const messageText = document.createElement("span");
messageText.textContent = ` wrote: ${usersMessage}`;

newMessage.appendChild(authorLink);
newMessage.appendChild(messageText);

const removeButton = document.createElement("button");
removeButton.innerText = "remove";
removeButton.type = "button";

removeButton.addEventListener("click", () => {
    const entry = removeButton.parentNode;
    entry.remove();
});


newMessage.appendChild(removeButton);
messageList.appendChild(newMessage);

event.target.reset();

});

// PROJECTS (Fetch API)

fetch("https://api.github.com/users/aschiefee/repos")   
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();              
  })
  .then((data) => {
    const repositories = data;           
    console.log(repositories);           

    // Same pattern as your Skills section
    const projectSection = document.querySelector("#projects");
    const projectList = projectSection.querySelector("ul");

    for (let i = 0; i < repositories.length; i++) {
      const project = document.createElement("li");  
      project.innerText = repositories[i].name;       
      projectList.appendChild(project);               
    }
  })
  .catch((error) => {
    console.error("Could not load projects:", error);

    const projectSection = document.querySelector("#projects");
    const message = document.createElement("p");
    message.innerText = "Sorry, projects couldn't be loaded right now. Please try again later.";
    projectSection.appendChild(message);              
  });