function writeProjectList(storage) {
  const nav = document.querySelector("nav");
  while (nav.hasChildNodes()) {
    nav.removeChild(nav.firstChild);
  }

  for (let i of storage.projects) {
    const projectDelete = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );
    const deleteIcon = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );
    projectDelete.setAttribute("viewBox", "0 0 24 24");
    deleteIcon.setAttribute(
      "d",
      "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"
    );
    const deleteWrap = document.createElement("button");

    const projectBox = document.createElement("div");
    const projectTitle = document.createElement("p");
    projectBox.setAttribute("data-id", i.id);
    deleteWrap.setAttribute("id", "delete-project");
    projectTitle.setAttribute("id", "project-name");
    projectTitle.textContent = i.title;

    projectDelete.appendChild(deleteIcon);
    deleteWrap.appendChild(projectDelete);
    projectBox.append(deleteWrap, projectTitle);
    nav.appendChild(projectBox);
  }
}

function fillBody(project) {
  const main = document.querySelector(".project-body");

  const topRow = document.createElement("div");
  const titleWrapper = document.createElement("div");
  const title = document.createElement("h1");
  const projectRename = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
  );
  const renameIcon = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
  );
  projectRename.setAttribute("viewBox", "0 0 24 24");
  renameIcon.setAttribute(
    "d",
    "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z"
  );

  const rename = document.createElement("button");

  title.textContent = project.title;

  const newItem = document.createElement("button");
  newItem.setAttribute("data-id", project.id);
  newItem.setAttribute("id", "new-item");
  newItem.textContent = "New Item";
  rename.setAttribute("data-id", project.id);
  rename.setAttribute("id", "rename-project-icon");

  const columnInfo = document.createElement("div");
  const nameCol = document.createElement("p");
  const prioCol = document.createElement("p");
  const dueCol = document.createElement("p");

  nameCol.textContent = "To Do:";
  prioCol.textContent = "Priority:";
  dueCol.textContent = "Due by:";
  columnInfo.append(nameCol, prioCol, dueCol);

  while (main.hasChildNodes()) {
    main.removeChild(main.firstChild);
  }

  projectRename.appendChild(renameIcon);
  rename.appendChild(projectRename);
  titleWrapper.append(title, rename);
  topRow.append(titleWrapper, newItem);
  main.append(topRow, columnInfo);

  for (let i of project.toDo) {
    const wrapper = document.createElement("div");
    const title = document.createElement("p");
    const prio = document.createElement("p");
    const due = document.createElement("p");
    const expand = document.createElement("button");
    const showMore = document.createElement("button");

    title.textContent = i.title;
    prio.textContent = i.prio;
    if (i.prio === "Low") {
      prio.style.color = "#5BC3EB";
    } else if (i.prio === "Medium") {
      prio.style.color = "#F5B700";
    } else if (i.prio === "High") {
      prio.style.color = "#ED1B24";
    }
    due.textContent = i.due;
    expand.textContent = "...";
    expand.setAttribute("id", "edit-to-do");
    expand.setAttribute("title", "Edit item");
    showMore.textContent = ">";
    showMore.setAttribute("title", "Expand item");
    showMore.setAttribute("id", "expand-to-do");
    wrapper.setAttribute("data-id", i.id);
    wrapper.setAttribute("class", "item");

    wrapper.append(showMore, title, prio, due, expand);
    main.appendChild(wrapper);
  }
}

function formValidator(form, title, date, titleDom, dateDom) {
  if (form.get(title) === "" && form.get(date) === "") {
    titleDom.setAttribute("class", "invalid");
    dateDom.setAttribute("class", "invalid");
    alert("Please enter a to do title and a date");
  } else if (form.get(title) === "") {
    titleDom.setAttribute("class", "invalid");
    alert("Please enter a to do title");
  } else if (form.get(date) === "") {
    dateDom.setAttribute("class", "invalid");
    alert("Please enter a date");
  } else {
    titleDom.setAttribute("class", "");
    dateDom.setAttribute("class", "");
  }
}

export { writeProjectList, fillBody, formValidator };

// Create element class
// Take arguments:
//
