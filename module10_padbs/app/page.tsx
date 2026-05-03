'use client';

import React, { useState, useEffect } from 'react';

const Page = () => {
  // --- Data Section ---
  const response = {
    page: 1,
    results: [
      {
        userId: 1,
        id: 1,
        title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
        image: "https://picsum.photos/500?random=1",
      },
      {
        userId: 1,
        id: 2,
        title: "qui est esse",
        body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
        image: "https://picsum.photos/500?random=2",
      },
      {
        userId: 1,
        id: 3,
        title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
        body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
        image: "https://picsum.photos/500?random=3",
      },
      {
        userId: 1,
        id: 4,
        title: "eum et est occaecati",
        body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
        image: "https://picsum.photos/500?random=4",
      },
      {
        userId: 1,
        id: 5,
        title: "nesciunt quas odio",
        body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
        image: "https://picsum.photos/500?random=5",
      },
    ],
  };

  // --- State for Counter ---
  const [count, setCount] = useState(0);

  // --- useEffect for Alert Logic ---
  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`Wow! You reached ${count}, which is divisible by 10!`);
    }
  }, [count]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      
      {/* 1. Navigation Bar (Flexbox) */}
      <nav className="flex items-center justify-between px-8 py-4 bg-blue-600 text-white shadow-md">
        <div className="text-2xl font-bold tracking-tight">Gemini Dev</div>
        <ul className="flex space-x-6 font-medium">
          <li className="hover:text-blue-200 cursor-pointer transition">Home</li>
          <li className="hover:text-blue-200 cursor-pointer transition">Profile</li>
          <li className="hover:text-blue-200 cursor-pointer transition">About Me</li>
          <li className="hover:text-blue-200 cursor-pointer transition">Contact</li>
        </ul>
      </nav>

      <main className="p-8">
        
        {/* 2. Counter Demo (useState & useEffect) */}
        <section className="max-w-md mx-auto mb-12 p-6 bg-white rounded-xl shadow-lg text-center">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Website Counter Demo</h2>
          <div className="text-5xl font-bold text-blue-600 mb-6">{count}</div>
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => setCount(count + 1)}
              className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              +
            </button>
            <button 
              onClick={() => setCount(count - 1)}
              className="px-6 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
            >
              -
            </button>
            <button 
              onClick={() => setCount(0)}
              className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Reset
            </button>
          </div>
          <p className="mt-4 text-sm text-gray-500 italic">Alert triggers every 10 counts.</p>
        </section>

        <hr className="mb-12 border-gray-300" />

        {/* 3. Card Grid Section (JS Map & Responsive Grid) */}
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Article Feed</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {response.results.map((item) => (
            <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 capitalize leading-tight">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.body}
                </p>
                <button className="mt-4 text-blue-600 font-semibold hover:underline">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>

      </main>

      <footer className="bg-gray-800 text-gray-400 py-6 text-center mt-12">
        <p>&copy; 2024 Gemini Dev Project. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
};

export default Page;