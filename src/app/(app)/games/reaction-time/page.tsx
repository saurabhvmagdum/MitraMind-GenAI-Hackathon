"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Timer, Zap, BrainCircuit } from 'lucide-react';
import { analyzeGameResultsAction } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';

type GameState = 'idle' | 'waiting' | 'active' | 'finished';

export default function ReactionTimeGamePage() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);
  const [analysis, setAnalysis] = useState<{ insights: string; concerns: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const startGame = () => {
    setGameState('waiting');
    setReactionTime(null);
    setAnalysis(null);
    const randomDelay = Math.random() * 2000 + 1000; // 1-3 seconds
    const id = setTimeout(() => {
      setGameState('active');
      setStartTime(Date.now());
    }, randomDelay);
    setTimeoutId(id);
  };

  const handleClick = () => {
    if (gameState === 'waiting') {
      if (timeoutId) clearTimeout(timeoutId);
      setGameState('idle');
      alert("Too soon! Wait for the color to change.");
    } else if (gameState === 'active' && startTime) {
      setReactionTime(Date.now() - startTime);
      setGameState('finished');
    }
  };
  
  useEffect(() => {
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [timeoutId]);

  const handleAnalyze = async () => {
    if (reactionTime === null) return;
    setIsLoading(true);
    setAnalysis(null);
    const result = await analyzeGameResultsAction({
        gameType: 'reaction-time',
        results: JSON.stringify({ reactionTimeMs: reactionTime }),
    });
    if (result.success && result.data) {
        setAnalysis(result.data);
    } else {
        alert(result.error);
    }
    setIsLoading(false);
  };

  const getBackgroundColor = () => {
    switch(gameState) {
        case 'waiting': return 'bg-accent'; // Orange
        case 'active': return 'bg-green-400'; // Green
        default: return 'bg-card';
    }
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold font-headline tracking-tight flex items-center justify-center gap-2">
            <Timer /> Reaction Time Test
        </h1>
        <p className="text-muted-foreground">
          Click the box as soon as it turns green.
        </p>
      </div>

      <Card>
        <CardContent 
            className={`mt-6 rounded-lg h-64 flex items-center justify-center text-center cursor-pointer transition-colors duration-200 ${getBackgroundColor()}`}
            onClick={handleClick}
        >
          {gameState === 'idle' && (
            <Button onClick={(e) => {e.stopPropagation(); startGame();}}>Start Game</Button>
          )}
          {gameState === 'waiting' && <p className="text-xl font-semibold text-accent-foreground">Wait for green...</p>}
          {gameState === 'active' && <p className="text-xl font-semibold text-white">Click Now!</p>}
          {reactionTime !== null && gameState === 'finished' && (
            <div className='text-center'>
                <p className="text-4xl font-bold flex items-center gap-2"><Zap /> {reactionTime} ms</p>
                <Button onClick={startGame} className="mt-4">Play Again</Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      {reactionTime !== null && gameState === 'finished' && (
        <Card>
            <CardHeader>
                <CardTitle>Analysis</CardTitle>
                <CardDescription>Get AI-powered insights on your performance.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={handleAnalyze} disabled={isLoading}>
                    <BrainCircuit className="mr-2" />
                    {isLoading ? 'Analyzing...' : 'Analyze with AI'}
                </Button>
                {isLoading && <Skeleton className="h-24 w-full mt-4" />}
                {analysis && (
                    <Alert className="mt-4">
                      <AlertTitle>AI Insights</AlertTitle>
                      <AlertDescription className="space-y-2">
                        <p><strong>Insights:</strong> {analysis.insights}</p>
                        <p><strong>Concerns:</strong> {analysis.concerns}</p>
                      </AlertDescription>
                    </Alert>
                )}
            </CardContent>
        </Card>
      )}
    </div>
  );
}
