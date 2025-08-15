import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Send, Bot, User, Paperclip, Smile, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface MessageHistory {
  role: "user" | "assistant";
  content: string;
}

interface ChatPartner {
  id: string;
  name: string;
  avatar: string;
  isBot: boolean;
}

const chatPartners: ChatPartner[] = [
  {
    id: "hitish",
    name: "Hitish Choudhary",
    avatar: "https://github.com/hiteshchoudhary.png",
    isBot: false,
  },
  {
    id: "piyush",
    name: "Piyush Garg",
    avatar: "https://github.com/piyushgarg-dev.png",
    isBot: false,
  },
];

export function ChatInterface() {
  const [historyMessages, setHistoryMessages] = useState<MessageHistory[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [currentPartner, setCurrentPartner] = useState<ChatPartner>(
    chatPartners[0]
  );
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialGreeting =
    currentPartner.name === "Hitish Choudhary"
      ? "Hello! 👋 Whether you’re coding or taking a short break, feel free to ask – I’m right here to assist. ☕💻"
      : "Hello! 🔥 This is Piyush – how can I help you today? Let me know and I’ll get right on it.";

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: initialGreeting,
      sender: "bot",
      timestamp: new Date(),
    },
  ]);

  const port = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

  const responseFromPerson = async (userResponse: string) => {
    let extension =
      currentPartner.name === "Hitish Choudhary" ? "hiteshsir" : "piyushsir";
    try {
      let response = await axios.post(`${port}/${extension}`, {
        question: userResponse,
        history: historyMessages,
      });
      return response.data.content;
    } catch (error) {
      console.error("API call failed:", error);
      return "Sorry, I couldn't get a response right now. Please try again later.";
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const userMessageText = newMessage.trim();

    const userMessage: Message = {
      id: Date.now().toString(),
      text: userMessageText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    setHistoryMessages((prev) => [
      ...prev,
      { role: "user", content: userMessageText },
    ]);

    setNewMessage("");

    if (!currentPartner.isBot) {
      setIsTyping(true);
      const botReply = await responseFromPerson(userMessageText);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botReply,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);

      setHistoryMessages((prev) => [
        ...prev,
        { role: "assistant", content: botReply },
      ]);

      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handlePartnerChange = (partnerId: string) => {
    const partner = chatPartners.find((p) => p.id === partnerId);
    if (partner) {
      setCurrentPartner(partner);
      const greetingMessage =
        partner.name === "Hitish Choudhary"
          ? "Hello! 👋 Whether you’re coding or taking a short break, feel free to ask – I’m right here to assist. ☕💻"
          : "Hello! 🔥 This is Piyush – how can I help you today? Let me know and I’ll get right on it.";

      setMessages([
        {
          id: "1",
          text: greetingMessage,
          sender: "bot",
          timestamp: new Date(),
        },
      ]);

      setHistoryMessages([{ role: "assistant", content: greetingMessage }]);
    }
  };

  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div className="h-[80vh] w-full overflow-hidden bg-gradient-to-br from-background via-background to-muted relative">
      {/* Background decorations */}
      <div
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,hsl(var(--primary)/0.08),transparent_40%),radial-gradient(circle_at_80%_30%,hsl(var(--secondary)/0.1),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_95%,hsl(var(--border))_96%),linear-gradient(to_bottom,transparent_95%,hsl(var(--border))_96%)] bg-[size:20px_20px] opacity-40" />
      </div>

      {/* Top bar */}
      <header className="relative z-10 border-b border-border/60 bg-card/60 backdrop-blur">
        <div className="mx-auto max-w-8xl px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-3">
            <img
              src={currentPartner.avatar}
              className="w-9 h-9 rounded-xl ring-2 ring-primary/20"
            />
            <div>
              <h1 className="text-base font-semibold">{currentPartner.name}</h1>
              <p className="text-xs text-muted-foreground">
                {currentPartner.isBot ? "AI Assistant" : "Available"}
              </p>
            </div>
          </div>
          <div className="ml-auto md:hidden">
            <Select
              value={currentPartner.id}
              onValueChange={handlePartnerChange}
            >
              <SelectTrigger className="w-44 bg-background/70 border-border/70">
                <SelectValue placeholder="Switch" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {chatPartners.map((partner) => (
                  <SelectItem key={partner.id} value={partner.id}>
                    <div className="flex items-center gap-2">
                      <img
                        src={partner.avatar}
                        className="w-6 h-6 rounded-full"
                      />
                      <span>{partner.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-12 h-[calc(100vh-57px)]">
        {/* Sidebar */}
        <aside className="hidden md:block col-span-3 border-r border-border/60 bg-card/40 backdrop-blur overflow-y-auto">
          <div className="h-full p-1 space-y-4">
            <h2 className="text-xs font-medium uppercase text-muted-foreground">
              Conversations
            </h2>
            <div className="space-y-2">
              {chatPartners.map((p) => {
                const active = p.id === currentPartner.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => handlePartnerChange(p.id)}
                    className={cn(
                      "w-full flex items-center gap-3 rounded-2xl border p-1 transition-all",
                      active
                        ? "bg-primary/10 border-primary/50"
                        : "bg-background/60 border-border hover:bg-accent/40"
                    )}
                  >
                    <img src={p.avatar} className="w-9 h-9 rounded-xl" />
                    <div className="text-left min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-muted-foreground flex items-center gap-1 truncate">
                        {p.isBot ? (
                          <Bot className="h-3 w-3" />
                        ) : (
                          <User className="h-3 w-3" />
                        )}
                        {p.isBot ? "AI" : "Human"}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Chat area */}
        <main className="col-span-12 md:col-span-9 flex flex-col h-screen">
          <div
            ref={messagesContainerRef}
    className="flex-1 overflow-y-auto px-3 sm:px-6 py-4"
          >
            <div className="mx-auto overflow-y-auto max-w-3xl space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex items-start gap-3",
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {msg.sender === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <Card
                    className={cn(
                      "px-4 py-2 max-w-[80%]",
                      msg.sender === "user"
                        ? "bg-primary text-primary-foreground rounded-l-2xl rounded-tr-2xl"
                        : "bg-muted rounded-r-2xl rounded-tl-2xl"
                    )}
                  >
                    {msg.text}
                  </Card>
                  {msg.sender === "user" && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Composer */}
          <div className="sticky mt-64 bottom-0 w-full bg-gradient-to-t from-background via-background/80 to-transparent">
            <div className="mx-auto max-w-3xl px-3 sm:px-6 pb-4">
              <div className="rounded-2xl border border-border/60 bg-card/70 backdrop-blur p-2 shadow-sm">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="rounded-xl" disabled>
                    <Paperclip className="h-4 w-4" />
                  </Button>

                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={`Message ${currentPartner.name}...`}
                    className="flex-1 border-0 bg-transparent focus-visible:ring-0 text-base"
                  />

                  <Button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() || isTyping}
                    className="rounded-xl px-4"
                  >
                    {isTyping ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground px-2 pt-1">
                  <Smile className="h-3.5 w-3.5" />
                  <span>Press Enter to send • Shift+Enter for new line</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
