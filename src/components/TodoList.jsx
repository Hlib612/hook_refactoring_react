import { useState } from "react";

export default function TodoList(){

    [text, setText] = useState('');
    [todos, setTodos] = useState([])

    handleChange = (event) => {
    setText(text = event.target.value)
  };

  addTodo = () => {
    if (!text.trim()) return;

    // setState({
    //   todos: [...this.state.todos, this.state.text],
    //   text: "",
    // });
  };
}


















// import React, { Component } from "react";

// class TodoList extends Component {
//   state = {
//     todos: [],
//     text: "",
//   };

//   handleChange = (e) => {
//     this.setState({ text: e.target.value });
//   };

//   addTodo = () => {
//     if (!this.state.text.trim()) return;

//     this.setState({
//       todos: [...this.state.todos, this.state.text],
//       text: "",
//     });
//   };

//   deleteTodo = (index) => {
//     const newTodos = [...this.state.todos];
//     newTodos.splice(index, 1);

//     this.setState({ todos: newTodos });
//   };

//   render() {
//     return (
//       <div>
//         <input value={this.state.text} onChange={this.handleChange} />
//         <button onClick={this.addTodo}>Add</button>

//         <ul>
//           {this.state.todos.map((todo, i) => (
//             <li key={i}>
//               {todo}
//               <button onClick={() => this.deleteTodo(i)}>❌</button>
//             </li>
//           ))}
//         </ul>
//       </div>
//     );
//   }
// }

// export default TodoList;
