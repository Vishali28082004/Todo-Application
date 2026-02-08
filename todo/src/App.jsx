import { useEffect, useState } from 'react';
import axios from 'axios'
import './App.css'

function App() {

  const [title, setTitle] = useState("");
  const [card, setCard] = useState([]);


  const titleFunction = (e) => {
    setTitle(e.target.value)
  }


  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:5000/api/v1/todo/create-todo', {
        title: title
      })

      console.log('toto created:', response.data)
      setTitle("");
      getTodos();
    }

    catch (error) {
      console.log('error: ', error);

    }
  }


  const getTodos = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/v1/todo/get-todo');
      setCard(response.data.data);
      console.log(response.data.data)
    } catch (error) {
      console.log('error: ', error);

    }

  }

  useEffect(() => {
    getTodos();
  }, [])

  const updateTodo = async(id,newTitle)=>{
    try {
      const response = await axios.put(`http://localhost:5000/api/v1/todo/update-todo/${id}`,{
        title : newTitle
      })
      console.log('response: ', response);
    getTodos()

    } catch (error) {
      console.log('error: ', error);
      
    }
  }
  

  const deleteTodo = async (id)=>{
    try {
     await axios.delete(`http://localhost:5000/api/v1/todo/delete-todo/${id}`)
      getTodos();
    } catch (error) {
      console.log('error: ', error);
      
    }
  }


  return (
    <>
      <form onSubmit={onSubmit}>
        <div className='title-box'>
          <input
            className='task-input'
            placeholder='+ Add Title'
            onChange={titleFunction}
            value={title} />

          <button className='add-btn'>Add</button>
        </div>
      </form>

      <div className='todo-cards'>{
        card.map((todo) => (
          <div className='todo-card' key={todo._id}>
            <h3 className='title-name'>{todo.title}</h3>
            <div className='btns'>
            <button className='update-btn'
            onClick={ () => {
              const newTitle = prompt("Enter New Title:")
              if(newTitle)
                  updateTodo(todo._id,newTitle)  
            }}>Edit</button>
            <button className='del-btn'
            onClick={() => deleteTodo(todo._id)}>Delete</button>
          </div>
          </div>
        ))


      }

      </div>
    </>
  )
}

export default App
