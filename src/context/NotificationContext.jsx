import { createContext, useContext, useState } from "react";

const NotificationContext = createContext();

export function useNotification() {
  return useContext(NotificationContext);
}

export function NotificationProvider({ children }) {
  const [message, setMessage] = useState("");
  const [type, setType] = useState("success"); 

  const notify = (msg, type = "success") => {
    setMessage(msg);
    setType(type);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      {message && (
        <div
          className={`fixed inset-0 z-50 flex items-start justify-center mt-3.5 pointer-events-none`}
        >
          <div
            className={`
              px-6 py-3 rounded shadow-lg text-white text-lg transition-all
              ${type === "success" ? "bg-green-600" : ""}
              ${type === "error" ? "bg-red-600" : ""}
              ${type === "info" ? "bg-blue-600" : ""}
            `}
          >
            {message}
          </div>
        </div>
      )}
    </NotificationContext.Provider>
  );
}