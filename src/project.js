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

class Project {
  constructor(title) {
    this.title = title;
    this.toDo = [];
    this.id = crypto.randomUUID();
  }
  newItem(item) {
    this.toDo.push(item);
  }
  removeItem(id) {
    let temp;
    for (let index of this.toDo) {
      if (id === index.id) {
        temp = index;
      }
    }
    this.toDo.splice(this.toDo.indexOf(temp), 1);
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
