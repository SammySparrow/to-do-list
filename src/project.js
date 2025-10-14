class Storage {
  constructor() {
    this.projects = [];
  }
  newProject(project) {
    this.projects.push(project);
  }
  removeProject(id) {
    let temp;
    for (let index of this.projects) {
      if (id === index.id) {
        temp = index;
      }
    }
    this.projects.splice(this.projects.indexOf(temp), 1);
  }
}
// source id outside of method
// iterate over this.projects
// if id === project.id
// variable holds project reference
// splice(projects.indexOf(project var), 1)

class Project {
  constructor(title) {
    this.title = title;
    this.toDo = [];
    this.id = crypto.randomUUID();
  }
  newItem(item) {
    this.toDo.push(item);
  }
  removeItem(index) {
    this.toDo.splice(index, 1);
  }
  renameProject(newName) {
    this.title = newName;
  }
}

class ToDo {
  constructor(title, desc, due, prio) {
    this.title = title;
    this.desc = desc;
    this.due = due;
    this.prio = prio;
    this.id = crypto.randomUUID();
  }
  editItem(title, desc, due, prio) {
    this.title = title;
    this.desc = desc;
    this.due = due;
    this.prio = prio;
  }
}

export { Storage, Project, ToDo };
