import { createContext, useContext, useState } from "react";

const FileContext = createContext();

export const useFileContext = () => useContext(FileContext);

export const FileProvider = ({ children }) => {
  // Fresh empty files array each session
  const [files, setFiles] = useState([]);

  // Product ID also resets each reload
  const [productId, setProductId] = useState("");

  return (
    <FileContext.Provider value={{ files, setFiles, productId, setProductId }}>
      {children}
    </FileContext.Provider>
  );
};
