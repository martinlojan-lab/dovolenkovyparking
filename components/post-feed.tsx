import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal } from "lucide-react";

const posts = [
  {
    id: 1,
    author: "Jan Novák",
    time: "před 2 hodinami",
    content: "Krásný den na procházce! 🌞",
    image: "https://images.unsplash.com/photo-1632858265907-961f1454ccf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NjQwMjM2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 45,
    comments: 8,
    shares: 2,
  },
  {
    id: 2,
    author: "Jan Novák",
    time: "včera",
    content: "Produktivní den v práci! 💻 #tech #coding #work",
    image: "https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NDAzMTUyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 123,
    comments: 15,
    shares: 5,
  },
  {
    id: 3,
    author: "Jan Novák",
    time: "před 3 dny",
    content: "Děkuji všem za gratulace! 🎉",
    likes: 234,
    comments: 42,
    shares: 3,
  },
];

export function PostFeed() {
  return (
    <div className="space-y-4">
      {/* Create Post Card */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex gap-2">
          <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          <button className="flex-1 text-left px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-500">
            Co máš na mysli, Jane?
          </button>
        </div>
        
        <div className="border-t mt-3 pt-3 flex gap-2">
          <button className="flex-1 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-gray-600">
            <div className="w-5 h-5 text-red-500">📹</div>
            <span>Video</span>
          </button>
          <button className="flex-1 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-gray-600">
            <div className="w-5 h-5 text-green-500">🖼️</div>
            <span>Fotka/video</span>
          </button>
          <button className="flex-1 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-gray-600">
            <div className="w-5 h-5 text-yellow-500">😊</div>
            <span>Pocit/aktivita</span>
          </button>
        </div>
      </div>

      {/* Posts */}
      {posts.map((post) => (
        <div key={post.id} className="bg-white rounded-lg shadow">
          {/* Post Header */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300"></div>
              <div>
                <h3>{post.author}</h3>
                <p className="text-sm text-gray-600">{post.time}</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <MoreHorizontal className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Post Content */}
          <div className="px-4 pb-3">
            <p>{post.content}</p>
          </div>

          {/* Post Image */}
          {post.image && (
            <ImageWithFallback
              src={post.image}
              alt="Post"
              className="w-full max-h-[600px] object-cover"
            />
          )}

          {/* Post Stats */}
          <div className="px-4 py-2 flex items-center justify-between text-sm text-gray-600">
            <span>{post.likes} To se mi líbí</span>
            <div className="flex gap-3">
              <span>{post.comments} komentářů</span>
              <span>{post.shares} sdílení</span>
            </div>
          </div>

          {/* Post Actions */}
          <div className="border-t px-2 py-1 flex gap-1">
            <button className="flex-1 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-gray-600">
              <ThumbsUp className="w-5 h-5" />
              <span>Líbí se mi to</span>
            </button>
            <button className="flex-1 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-gray-600">
              <MessageCircle className="w-5 h-5" />
              <span>Komentovat</span>
            </button>
            <button className="flex-1 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-gray-600">
              <Share2 className="w-5 h-5" />
              <span>Sdílet</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
