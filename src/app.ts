///<reference path="models/drag-drop.ts"/>
///<reference path="models/project.ts"/>
///<reference path="state/project-state.ts"/>
///<reference path="utils/validation.ts"/>
///<reference path="decorators/autobind.ts"/>

//----- the order matter
///<reference path="components/base-component.ts"/>
///<reference path="components/project-list.ts"/>
///<reference path="components/project-input.ts"/>

namespace App {
  // new ProjectInput();
  const prjInput = new ProjectInput();
  const activePrjList = new ProjectList('active');
  const finishedPrjList = new ProjectList('finished');
}
