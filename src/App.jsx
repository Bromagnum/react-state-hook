import { useState } from "react";
import ComponentOne from "./components/ComponentOne";
import ComponentTwo from "./components/ComponentTwo";
import ExampleOne from "./components/ExampleOne";
// State is way to store and manage data that can change over time and effects how the componenet renders. Defeined state  using useState Hook, which allows you to  set and initial value nad provides a way to update that state

// Hooks they ley you use state and other React features without writing a class
function App() {
  const [count, setCount] = useState(0);
  // const [count, setCount] = useState(0);
  // const increment = () => setCount(count + 1);
  // const decrement = () => setCount(count - 1);

  // const [friends, setFriends] = useState(["Alex", "John"]);
  // const addOneFriend = () => setFriends([...friends, "Göktuğ"]);
  // const removeFriend = () => setFriends(friends.filter((f) => f !== "John"));

  // const updateFriend = () => {
  //   setFriends(friends.map((f) => (f === "Alex" ? "Göktuğ özfen" : f)));
  // };

  // const [movie, setMovie] = useState({
  //   title: "LOTR",
  //   ratings: 7,
  // });

  // const handleClick = () => {
  //   // const copyMovie = {
  //   //   ...movie,
  //   //   ratings: 5,
  //   // };
  //   setMovie({ ...movie, ratings: 5 });
  // };

  // const [movies, setMovies] = useState([
  //   { id: 1, title: "Spiderman", ratings: 3 },
  //   { id: 2, title: "Superman", ratings: 6 },
  // ]);
  // const changeName = () => {
  //   setMovies(
  //     movies.map((m) => (m.id === 1 ? { ...movies, title: "John sick" } : m))
  //   );
  // };
  return (
    <section>
      <ExampleOne/>
      <ComponentOne count={count} onClickHandler={() => setCount(count + 1)} />
      <ComponentTwo count={count} onClickHandler={() => setCount(count + 1)} />
      {/* {movies.map((m, i) => (
        <li key={`${m}-${i}`}>{m.title}</li>
      ))}

      <button onClick={changeName}>Change name</button>
      <h1>Title: {movie.title}</h1>
      <p>Ratings: {movie.ratings}</p>

      <button onClick={handleClick}>Change Rating</button>
      <h1>{count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>

      {friends.map((f, i) => (
        <li key={`${f}-${i}`}>{f}</li>
      ))}
      <button onClick={addOneFriend}>Add New friend</button>
      <button onClick={removeFriend}>Remove Friend</button>
      <button onClick={updateFriend}>Update one friend</button> */}
    </section>
  );
}

export default App;
