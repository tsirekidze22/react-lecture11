import { useEffect } from "react";

const Greeting = ({ name }) => {
  useEffect(() => {
    console.log("log in Greeting component");
  }, [name]);

  return <h2>Hello, {name}</h2>;
};

export default Greeting;
