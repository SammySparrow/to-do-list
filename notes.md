To do:

1. Change currentProject variable to be tracked inside of Storage class

Find dependencies for the variable "currentProject", list them down.

2. Create functions for printing out page and new projects for example:

   let newProjectTitle = prompt("Please enter a project name");
   if (newProjectTitle === null || newProjectTitle === "") {
   newProjectTitle = "New Project";
   }
   const newProject = new Project(newProjectTitle);
   globalStorage.newProject(newProject);
   writeProjectList(globalStorage);
   fillBody(newProject);
   currentProject = newProject;

This should become one function call.
A "new project" function that prompts the user are returns the newly created project
and a "populate body" function that accepts the project as an argument, then fills
the body out using fillBody and writeProjectList.

3. Priority function to handle finding the value of priority

Need a function that handles finding the value of the "priority" property, then takes
an argument as to what operation to perform on it. Two examples:

    if (index.prio === "Low") {
      document.querySelector("#low").setAttribute("checked", "");
    } else if (index.prio === "Medium") {
      document.querySelector("#med").setAttribute("checked", "");
    } else if (index.prio === "High") {
      document.querySelector("#high").setAttribute("checked", "");
    }

    if (i.prio === "Low") {
      prio.style.color = "#5BC3EB";
    } else if (i.prio === "Medium") {
      prio.style.color = "#F5B700";
    } else if (i.prio === "High") {
      prio.style.color = "#ED1B24";
    }

One one function should exist for these two if statements.
Should also delegate style to CSS, which would mean both if statements could just an
argument for "to do item" and attribute options?

New project function
v
Take input, return new project
v
Populate body function (project arg)
v
writeProjectList
v
fillBody(project arg)
v
globalStorage current project = project arg
