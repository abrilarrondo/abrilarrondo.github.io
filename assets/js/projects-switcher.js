let projectTags = ["one-call-away", "querida-elvira", "symbiotica", "vessel", "algaes-advertising-needs-to-change", "readyas"]
let currProject = "";
document.addEventListener("DOMContentLoaded", function () {
  let init_url = window.location.href;
  if (projectTags.includes(init_url.split("#")[1])) {
    showProject(init_url.split("#")[1]);
  } else {
    showProject("one-call-away");
  };
});
function showProject(tag) {
  let projectChangedTo = "";
  let currIndex = 0;
  let projectArray = Array.from(document.getElementsByClassName("project"));
  if (tag == "next") {
    for (i = 0; i < projectArray.length; i++) {
      let element = projectArray[i];
      if (element.classList.contains("shown")) {
        currIndex = projectArray.indexOf(element);
        if (currIndex + 1 < projectArray.length) {
          currIndex = i + 1;
          projectChangedTo = projectArray[currIndex].id;
          hideAllProjects(projectArray);
          projectShowSwitch(projectChangedTo);
        } else {
          currIndex = 0;
          projectChangedTo = projectArray[currIndex].id;
          hideAllProjects(projectArray);
          projectShowSwitch(projectChangedTo);
        };
        break;
      };
    };
  } else if (tag == "prev") {
    for (i = 0; i < projectArray.length; i++) {
      let element = projectArray[i];
      if (element.classList.contains("shown")) {
        currIndex = projectArray.indexOf(element);
        if (currIndex - 1 >= 0) {
          currIndex = i - 1;
          projectChangedTo = projectArray[currIndex].id;
          hideAllProjects(projectArray);
          projectShowSwitch(projectChangedTo);
        } else {
          currIndex = projectArray.length - 1;
          projectChangedTo = projectArray[currIndex].id;
          hideAllProjects(projectArray);
          projectShowSwitch(projectChangedTo);
        }
        break;
      };
    };
  } else {
    projectChangedTo = tag;
    hideAllProjects(projectArray);
    projectShowSwitch(projectChangedTo);
    hideShowProjectSelect("close");
  };
};
function hideAllProjects (a) {
  a.forEach((ele) => {
    ele.classList.remove("shown");
  })
}
function projectShowSwitch (projectChangedTo) {
  document.getElementById(projectChangedTo).classList.add("shown");
  updateCurrProjectChoice(projectChangedTo);
  window.location.href = window.location.href.split("projects")[0]+"projects/#"+projectChangedTo;
  window.scrollTo(0, 0);
};
function updateCurrProjectChoice (tag) {
  let currProjectEle = document.getElementById("current-project");
  let titleText = titleFromTag(tag);
  currProjectEle.innerHTML = titleText;
};
function titleFromTag(tag) {
  if (tag == "one-call-away") {
    return "<em>One Call Away</em> (2026)";
  } else if (tag == "querida-elvira") {
    return "<em>Querida Elvira</em> (2026)";
  } else if (tag == "symbiotica") {
    return "<em>Symbiotica</em> (2026)";
  } else if (tag == "vessel") {
    return "<em>Vessel</em> (2024)";
  } else if (tag == "algaes-advertising-needs-to-change") {
    return "<em>Algae's Advertising Needs to Change</em> (2025)";
  } else if (tag == "readyas") {
    return "<em>ReadyAs</em> (2025)";
  } else {
    return "Select a project";
  }
}
function hideShowProjectSelect (instruction) {
  let mobileProjectNav = document.getElementsByClassName("project-nav mobile")[0];
  if (instruction == "close") {
    mobileProjectNav.classList.remove("open");
  } else {
    if (mobileProjectNav.classList.contains("open")) {
      mobileProjectNav.classList.remove("open");
    } else {
      mobileProjectNav.classList.add("open");
    };
  };
};