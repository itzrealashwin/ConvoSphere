import { Header } from "@/components/Header";
import { ChatInterface } from "@/components/ChatInterface";
import { Badge } from "@/components/ui/badge";
import { Users, MessageSquare, Zap, Star, Code, Heart, Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-900 via-slate-900 to-black text-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Glow background */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-600/20 to-transparent blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
        
            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">
                Chat without limits
              </span>{" "}
              <span className="block text-white/90">
                with real-time AI magic ✨
              </span>
            </h1>

            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
              Every message isn’t just a reply — it’s a spark for a new story.  
              Dive into intelligent conversations, meet communities, and enjoy a truly seamless messaging experience powered by AI.
            </p>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Badge variant="outline" className="px-4 py-2 border-white/30 bg-white/5">
                <Users className="w-4 h-4 mr-2 text-pink-300" />
                Real-time chat
              </Badge>
              <Badge variant="outline" className="px-4 py-2 border-white/30 bg-white/5">
                <MessageSquare className="w-4 h-4 mr-2 text-pink-300" />
                AI assistance
              </Badge>
              <Badge variant="outline" className="px-4 py-2 border-white/30 bg-white/5">
                <Zap className="w-4 h-4 mr-2 text-pink-300" />
                Instant messaging
              </Badge>
              <Badge variant="outline" className="px-4 py-2 border-white/30 bg-white/5">
                <Star className="w-4 h-4 mr-2 text-pink-300" />
                Smart replies
              </Badge>
              <Badge variant="outline" className="px-4 py-2 border-white/30 bg-white/5">
                <Heart className="w-4 h-4 mr-2 text-pink-300" />
                Community
              </Badge>
            </div>
          </div>

          {/* Right: Chat Preview */}
          <div className="relative">
            {/* Decorative sparkle */}
            <Sparkles className="absolute -top-8 -right-8 text-pink-300 animate-pulse" size={32} />
            <div className=" w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl transform rotate-1 hover:rotate-0 transition-all">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Code className="w-6 h-6 text-pink-300" />
                <h2 className="text-xl font-bold text-white">Live Chat Demo</h2>
              </div>
              <ChatInterface />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-16 bg-gradient-to-t from-black via-transparent to-transparent" />
    </div>
  );
};

export default Index;
