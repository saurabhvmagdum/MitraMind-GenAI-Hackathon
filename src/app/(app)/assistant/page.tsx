'use client';
import { useState, useRef, useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, Mic, Send, User } from 'lucide-react';
import { getAssistantResponseAction, type ChatMessage } from '@/app/actions';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { CrisisAlert } from '@/components/crisis-alert';
import { useToast } from '@/hooks/use-toast';

export default function AssistantPage() {
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const [showCrisisAlert, setShowCrisisAlert] = useState(false);
  const [crisisReason, setCrisisReason] = useState<string | undefined>();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: ChatMessage = { speaker: 'user', text: input };
    setHistory(prev => [...prev, userMessage]);
    setInput('');
    
    startTransition(async () => {
      const result = await getAssistantResponseAction(input, history);
      
      if (!result.success) {
        toast({
            variant: "destructive",
            title: "Error",
            description: result.error || "An unknown error occurred.",
        });
        // Optionally remove the user's message if the call failed
        setHistory(prev => prev.slice(0, -1));
        return;
      }
      
      if (result.crisisDetected) {
        setCrisisReason(result.reason);
        setShowCrisisAlert(true);
        // Don't add a response to history
      } else if (result.response) {
        const assistantMessage: ChatMessage = { speaker: 'assistant', text: result.response };
        setHistory(prev => [...prev, assistantMessage]);
      }
    });
  };

  return (
    <>
      <CrisisAlert open={showCrisisAlert} onOpenChange={setShowCrisisAlert} reason={crisisReason} />
      <div className="flex justify-center items-start h-full">
        <Card className="w-full max-w-3xl h-full flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Bot /> AI Wellness Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden">
            <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {history.length === 0 && (
                  <div className="text-center text-muted-foreground p-8">
                    <p>Start a conversation with your wellness assistant. <br /> How are you feeling today?</p>
                  </div>
                )}
                {history.map((msg, index) => (
                  <div key={index} className={cn("flex items-start gap-3", msg.speaker === 'user' ? 'justify-end' : 'justify-start')}>
                    {msg.speaker === 'assistant' && (
                      <Avatar className='border'>
                        <AvatarFallback><Bot /></AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        'rounded-lg px-4 py-2 max-w-[80%] whitespace-pre-wrap',
                        msg.speaker === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      {msg.text}
                    </div>
                     {msg.speaker === 'user' && (
                      <Avatar className='border'>
                        <AvatarFallback><User /></AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                 {isPending && (
                    <div className="flex items-start gap-3 justify-start">
                        <Avatar className='border'>
                            <AvatarFallback><Bot /></AvatarFallback>
                        </Avatar>
                        <div className="rounded-lg px-4 py-2 bg-muted">
                            <div className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                                <span className="w-2 h-2 bg-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                                <span className="w-2 h-2 bg-foreground rounded-full animate-pulse"></span>
                            </div>
                        </div>
                    </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter>
            <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
              <Textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your message here..."
                className="flex-1 resize-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                disabled={isPending}
              />
              <Button type="button" size="icon" variant="outline" disabled>
                <Mic className="h-4 w-4" />
                <span className="sr-only">Use Microphone</span>
              </Button>
              <Button type="submit" size="icon" disabled={!input.trim() || isPending}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
