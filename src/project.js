class Storage {
  constructor() {
    this.projects = [];
  }
  newProject(project) {
    this.projects.push(project);
  }
  removeProject(index) {
    this.projects.splice(index, 1);
  }
}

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
