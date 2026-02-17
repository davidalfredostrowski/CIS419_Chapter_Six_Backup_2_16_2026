import React from "react";

export const UserConsumer = ({ children }) => {
  const user = {
    username: "Test User",
    avatar: "/uploads/avatar1.png",
  };

  return React.Children.map(children, (child) =>
    React.cloneElement(child, { user })
  );
};

