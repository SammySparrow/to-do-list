class Storage {
  constructor() {
    this.projects = [];
    this.current;
  }
  newProject(project) {
    this.projects.push(project);
    this.current = project;
  }
  currentProject(project) {
    this.current = project;
  }
  retrieveProject(id) {
    for (let index of this.projects) {
      if (id === index.id) return index;
    }
  }
  removeProject(id) {
    this.projects.splice(this.projects.indexOf(this.retrieveProject(id)), 1);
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
  retrieveItem(id) {
    for (let index of this.toDo) {
      if (id === index.id) return index;
    }
  }
  removeItem(id) {
    this.toDo.splice(this.toDo.indexOf(this.retrieveItem(id)), 1);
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
