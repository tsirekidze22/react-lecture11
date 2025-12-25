import { useEffect, useState } from "react";
import "./App.css";
import Greeting from "./components/Greeting";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 3000,
  },
  {
    id: 2,
    name: "Mouse",
    price: 100,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 200,
  },
];
function App() {
  const [count, setCount] = useState(0);
  // const [list, setList] = useState(products);
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const fetched = true;
  const userId = 3;

  useEffect(() => {
    calculatePrice(quantity * price)
  }, [quantity, price])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typecode.com/todos"
        );
        const data = await response.json();
        // console.log(data);
        setTodos(data);
      } catch (error) {
        console.log(error);
        setError("Failed to fetch, please try again soon!");
      }
    };

    fetchData();
  }, []);

  // const decreaseValue = () => {
  //   if (count === 0) {
  //     return;
  //   }

  //   // if (count > 0) {
  //   setCount(count - 1);
  //   // }
  // };

  const increaseValue = () => {
    setCount((prev) => prev + 1);
  };

  // const handleDelete = (productId) => {
  //   const filteredProducts = list.filter((el) => el.id !== productId);
  //   console.log(filteredProducts);
  //   setList(filteredProducts);
  // };

  // Mounting - როცა კომპონენტი პირველ ჯერზე ემატება DOM-ში ხდება mounting. თუკი ელემენტი ამოვიღეთ DOM-დან, ესეიგი მოხდა unmount.
  // Rerendering - ხდება მაშინ როცა იცვლება state, ან ნახლდება props.
  return (
    <div>
      <input
        type="text"
        className="border rounded-sm"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <h3>My name is {name}</h3>
      <button
        className="border cursor-pointer rounded-sm bg-red-500 p-3"
        onClick={() => setName("")}
      >
        გასუფთავება
      </button>
      {/* <h3>{count}</h3> */}
      <button
        className="border cursor-pointer rounded-sm bg-green-500 p-3"
        onClick={increaseValue}
      >
        მნიშვნელობის გაზრდა
      </button>

      {fetched && <Greeting name={"nick"} />}

      {error && <p>{error}</p>}

      {todos.map((todo) => (
        <h3>{todo.title}</h3>
      ))}

      {/* 
      {list.map((item) => (
        <li key={item.id} className="flex items-center gap-2 mb-1">
          <h4>{item.name}</h4>
          <button
            className="bg-red-500 rounded-sm px-2 cursor-pointer"
            onClick={() => handleDelete(item.id)}
          >
            x
          </button>
        </li>
      ))} */}
    </div>
  );
}

export default App;
