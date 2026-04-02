import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [replyContent, setReplyContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    const res = await api.get('/community/posts');
    setPosts(res.data);
  };

  const fetchPost = async (id) => {
    const res = await api.get(`/community/posts/${id}`);
    setSelectedPost(res.data);
  };

  const createPost = async (e) => {
    e.preventDefault();
    await api.post('/community/posts', newPost);
    setNewPost({ title: '', content: '' });
    setShowForm(false);
    fetchPosts();
  };

  const addReply = async (e) => {
    e.preventDefault();
    await api.post(`/community/posts/${selectedPost.id}/replies`, { content: replyContent });
    setReplyContent('');
    fetchPost(selectedPost.id);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">💬 Community Forum</h1>
          <p className="text-gray-500 mt-1">Ask questions and share knowledge with fellow farmers.</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setSelectedPost(null); }} className="bg-green-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-800 transition">
          {showForm ? 'Cancel' : '+ New Post'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={createPost} className="bg-white rounded-xl shadow-sm border border-green-200 p-6 mb-6 space-y-4">
          <input type="text" placeholder="Post title" required value={newPost.title}
            onChange={e => setNewPost({...newPost, title: e.target.value})}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
          <textarea placeholder="Describe your question or share your knowledge..." required value={newPost.content}
            onChange={e => setNewPost({...newPost, content: e.target.value})}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 h-28" />
          <button type="submit" className="bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition">Post</button>
        </form>
      )}

      {selectedPost ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <button onClick={() => setSelectedPost(null)} className="text-green-600 text-sm mb-4 hover:underline">← Back to posts</button>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedPost.title}</h2>
          <p className="text-sm text-gray-400 mb-4">by {selectedPost.user?.name}</p>
          <p className="text-gray-700 mb-6 border-b pb-6">{selectedPost.content}</p>
          <h3 className="font-bold text-gray-700 mb-4">Replies ({selectedPost.replies?.length || 0})</h3>
          <div className="space-y-3 mb-6">
            {selectedPost.replies?.map(r => (
              <div key={r.id} className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 text-sm">{r.content}</p>
                <p className="text-xs text-gray-400 mt-1">— {r.user?.name}</p>
              </div>
            ))}
          </div>
          <form onSubmit={addReply} className="flex gap-3">
            <input type="text" placeholder="Write a reply..." required value={replyContent}
              onChange={e => setReplyContent(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
            <button type="submit" className="bg-green-700 text-white px-5 py-2 rounded-lg font-semibold hover:bg-green-800 transition">Reply</button>
          </form>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.length === 0 ? (
            <p className="text-gray-500 text-center py-12">No posts yet. Start the conversation!</p>
          ) : posts.map(p => (
            <div key={p.id} onClick={() => fetchPost(p.id)}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 cursor-pointer hover:border-green-300 hover:shadow-md transition">
              <h3 className="font-bold text-gray-800 mb-1">{p.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2">{p.content}</p>
              <p className="text-xs text-gray-400 mt-2">by {p.user?.name} · {p.replies?.length || 0} replies</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
