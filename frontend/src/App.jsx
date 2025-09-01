import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [stories, setStories] = useState([])

  useEffect(() => {
    axios.get('/api/stories')
      .then((response) => {
        setStories(response.data);
      })
      .catch((error) => {
        console.error('Error fetching stories:', error);
      });
  }, []);

  return (
    <>
     <h1>Welcome to Story Hub</h1>
     <p>Stories: {stories.length}</p>  
     {
      stories.map((story) => (
        <div key={story.id}>
          <h2>{story.title}</h2>
          <p>{story.content}</p>
        </div>
      ))
     }
    </>
  )
}

export default App
