import { MessageSquare, UsersRound, Settings2, Menu, MessageCircleCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Header() {
  return (
    <Card className="rounded-none border-b border-white/20 bg-white/10 backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-white/20 border border-white/30 rounded-xl flex items-center justify-center backdrop-blur-md">
              <MessageCircleCode className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-extrabold tracking-tight text-white drop-shadow-md">
                **ConvoSphere**
              </h1>
              <p className="text-xs text-white/70 drop-shadow-sm">Professional & Seamless Chat Experience</p>
            </div>
          </div>

       
        </div>
      </div>
    </Card>
  );
}
