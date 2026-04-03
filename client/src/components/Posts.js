import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Posts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/posts', { headers: { Authorization: `Bearer ${token}` } });
      setPosts(res.data);
    };
    fetchPosts();
  }, []);

  return (
    <div>
      <h2>Posts</h2>
      <Link to="/create">Create Post</Link>
      {posts.map(post => (
        <div key={post._id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <p>By {post.author.name}</p>
          {post.image && <img src={post.image} alt="Post" />}
        </div>
      ))}
    </div>
  );
};

export default Posts;