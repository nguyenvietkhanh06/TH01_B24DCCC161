import TodoList from "./components/TodoList";
import Color from "./components/Color";
import ShoppingCart from "./components/ShoppingCart";
import Post from "./components/Post";
import Quizz from "./components/Quizz";
function App() {
  return (
    <>
    <div> 
    <h1>Bài 1: To do List</h1>
    </div>
    <TodoList />

    <div>
    <h1>Bài 2: Color Box</h1>
    </div>
    <Color />

    <div>
    <h1>Bài 3: Giỏ hàng</h1>
    </div>
    <ShoppingCart />

    <div>
    <h1>Bài 4: Post</h1>
    </div>
    <Post />

    <div>
    <h1>Bài 5: Quizz </h1>
    </div>
    <Quizz />

    </>
  )

}

export default App;
