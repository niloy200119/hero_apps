export const getInstalledApps = () => {
  const installed = localStorage.getItem("installedApps");
  return installed ? JSON.parse(installed) : [];
};

export const addInstalledApp = (app) => {
  const installed = getInstalledApps();
  if (!installed.find((a) => a.id === app.id)) {
    installed.push(app);
    localStorage.setItem("installedApps", JSON.stringify(installed));
  }
};

export const removeInstalledApp = (appId) => {
  let installed = getInstalledApps();
  installed = installed.filter((app) => app.id !== appId);
  localStorage.setItem("installedApps", JSON.stringify(installed));
};

export const isAppInstalled = (appId) => {
  return getInstalledApps().some((app) => app.id === appId);
};
