import { createContext, useContext, useState, useRef } from "react";

const CreatePostContext = createContext(null);

export const CreatePostProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [postToEdit, setPostToEdit] = useState(null);
  const onSuccessRef = useRef(null);

  // post = null => modo creación;
  // post = objeto => modo edición;
  // onSuccess se llama después de guardar con éxito para refetch en MyPosts.
  const open = (post = null, onSuccess = null) => {
    setPostToEdit(post);
    onSuccessRef.current = onSuccess;
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setPostToEdit(null);
    onSuccessRef.current = null;
  };

  const triggerSuccess = () => onSuccessRef.current?.();

  return (
    <CreatePostContext.Provider
      value={{ isOpen, open, close, postToEdit, triggerSuccess }}
    >
      {children}
    </CreatePostContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCreatePost = () => useContext(CreatePostContext);
