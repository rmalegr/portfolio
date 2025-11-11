'use client';

import { useState } from 'react';
import { getEnhancedDescription } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function AiSuggestion({ initialText }: { initialText: string }) {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');
  const [error, setError] = useState('');
  const { toast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setSuggestion('');
    const result = await getEnhancedDescription(initialText);
    if (result.success && result.data) {
      setSuggestion(result.data);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    if (suggestion) {
      navigator.clipboard.writeText(suggestion);
      toast({
        title: 'Copied to clipboard!',
        description: 'You can now paste the suggestion.',
      });
    }
  };

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Original Text</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{initialText}</p>
        </CardContent>
      </Card>
      
      <div className="flex justify-center">
        <Button onClick={handleGenerate} disabled={loading}>
          {loading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {loading ? 'Generating...' : 'Enhance with AI'}
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {suggestion && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">AI Suggestion</CardTitle>
              <Button variant="ghost" size="icon" onClick={handleCopy}>
                <Copy className="h-4 w-4" />
                <span className="sr-only">Copy suggestion</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground">{suggestion}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
