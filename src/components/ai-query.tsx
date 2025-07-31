"use client";

import { useState, useEffect, useRef } from "react";
import { Sparkles, SendHorizontal, Bot, User, LoaderCircle } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";

// Interface to define the structure of a chat message
interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function AIQuery() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversation, setConversation] = useState<Message[]>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Effect to scroll to the bottom of the conversation when new messages appear
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [conversation, isLoading]);


  // Function to handle sending the question to our backend
  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: query };
    setConversation(prev => [...prev, userMessage]);
    const currentQuery = query;
    setQuery("");
    setIsLoading(true);

    try {
      // --- Call to your own backend at /api/ai ---
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: currentQuery }),
      });

      if (!response.ok) {
        throw new Error(`Error from backend API: ${response.statusText}`);
      }
      
      const result = await response.json();
      
      const assistantMessage: Message = { role: 'assistant', content: result.response };
      setConversation(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error("Error communicating with backend:", error);
      const errorMessage: Message = { role: 'assistant', content: "Ocorreu um erro. Por favor, tente novamente." };
      setConversation(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        variant="outline"
        className="relative hover:bg-primary/5 hover:text-foreground h-9 w-full justify-start rounded-[0.5rem] bg-background text-sm font-normal text-muted-foreground shadow-none gap-2"
        onClick={() => setOpen(true)}
      >
        <Sparkles className="h-4 w-4 text-primary" />
        <span className="inline-flex">Pergunte à IA...</span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[625px] h-[70vh] flex flex-col p-0">
          <DialogHeader className="p-6 pb-4 border-b">
            <DialogTitle className="flex items-center gap-2">
              <Bot /> Assistente Eccox APT
            </DialogTitle>
            <DialogDescription>
              Faça uma pergunta sobre o Eccox APT e a IA irá respondê-la com base na documentação.
            </DialogDescription>
          </DialogHeader>

          <div ref={scrollAreaRef} className="flex-1 overflow-y-auto p-6">
            <div className="space-y-4">
              {conversation.map((message, index) => (
                <div key={index} className={cn(
                  "flex items-start gap-3",
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}>
                  {message.role === 'assistant' && (
                    <div className="bg-primary text-primary-foreground p-2 rounded-full flex-shrink-0">
                      <Bot className="h-5 w-5" />
                    </div>
                  )}
                  <div className={cn(
                    "p-3 rounded-lg max-w-[85%]", 
                    message.role === 'user' 
                      ? "bg-blue-100 dark:bg-blue-900" 
                      : "bg-gray-100 dark:bg-gray-800"
                  )}>
                    {/* Main Change: Using ReactMarkdown to render content with styling for links */}
                    <div className="prose prose-sm dark:prose-invert max-w-none break-words prose-a:text-blue-600 dark:prose-a:text-blue-400 hover:prose-a:underline">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                          a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} />
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                   {message.role === 'user' && (
                    <div className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full flex-shrink-0">
                      <User className="h-5 w-5" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-3">
                   <div className="bg-primary text-primary-foreground p-2 rounded-full flex-shrink-0">
                      <Bot className="h-5 w-5" />
                    </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    <span>A pensar...</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 border-t bg-background">
            <form onSubmit={handleAsk} className="flex items-center gap-2">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Como posso criar um container de teste?"
                disabled={isLoading}
                className="flex-1"
              />
              <Button type="submit" disabled={isLoading || !query.trim()}>
                <SendHorizontal className="h-4 w-4" />
                <span className="sr-only">Enviar</span>
              </Button>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
