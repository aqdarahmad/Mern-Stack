import { useState } from 'react';
import './createpost.css';

export default function Createpost({ onAddPost }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(), 
      title,
      body,
    };

    onAddPost(newPost); 
    
  
  };

  return (
    <div className="form-container">
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        name="body"
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button onClick={handleSubmit}>Create Post</button>
    </div>
  );
}
