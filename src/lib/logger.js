export const Logger = {
  info: (message, data = null) => {
    const log = {
      level: "INFO",
      message,
      data,
      timestamp: new Date().toISOString(),
    };
    saveLog(log);
  },

  error: (message, data = null) => {
    const log = {
      level: "ERROR",
      message,
      data,
      timestamp: new Date().toISOString(),
    };
    saveLog(log);
  },
};

function saveLog(log) {
  let logs = JSON.parse(localStorage.getItem("app_logs")) || [];
  logs.push(log);
  localStorage.setItem("app_logs", JSON.stringify(logs));
}

