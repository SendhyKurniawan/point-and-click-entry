// A one-slot switchboard so story code can change scene without importing the scene registry (which imports story code).
let navigator = () => {};
export const setNavigator = (fn) => { navigator = fn; };
export const goTo = (sceneId, from) => navigator(sceneId, from);
