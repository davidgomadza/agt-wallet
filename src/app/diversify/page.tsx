'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getDiversificationPlan } from './actions';
import { Sparkles, Bot, User, Trash2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating Plan...' : 'Generate Plan'}
      <Sparkles className="ml-2 h-4 w-4" />
    </Button>
  );
}

export default function DiversifyPage() {
  const initialState = { message: null, plan: null, errors: {} };
  const [state, dispatch] = useActionState(getDiversificationPlan, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if(state.plan) {
        setShowResult(true);
    }
  }, [state.plan]);

  const handleReject = () => {
    setShowResult(false);
    // This is not ideal, we should probably reset the form state properly
    // but for now, we just hide the result.
    // A better approach would be to have a reset action.
    if (formRef.current) {
        // This is a hacky way to clear the form state visually, but not the server state
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:gap-8">
      <Card>
        <form action={dispatch} ref={formRef}>
          <CardHeader>
            <CardTitle className="font-headline">Diversification Assistant</CardTitle>
            <CardDescription>
              Tell us about your portfolio and goals, and our AI will suggest a diversification plan.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="portfolioComposition">Current Portfolio Composition</Label>
              <Textarea
                id="portfolioComposition"
                name="portfolioComposition"
                placeholder="e.g., 50% BTC, 30% ETH, 20% SOL"
                className="min-h-24"
                aria-describedby="portfolio-error"
              />
              <div id="portfolio-error" aria-live="polite" aria-atomic="true">
                {state.errors?.portfolioComposition &&
                  state.errors.portfolioComposition.map((error: string) => (
                    <p className="mt-2 text-sm text-destructive" key={error}>
                      {error}
                    </p>
                  ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="riskTolerance">Risk Tolerance</Label>
              <Select name="riskTolerance" defaultValue="medium">
                <SelectTrigger id="riskTolerance" aria-describedby="risk-error">
                  <SelectValue placeholder="Select risk tolerance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
               <div id="risk-error" aria-live="polite" aria-atomic="true">
                {state.errors?.riskTolerance &&
                  state.errors.riskTolerance.map((error: string) => (
                    <p className="mt-2 text-sm text-destructive" key={error}>
                      {error}
                    </p>
                  ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="investmentGoals">Investment Goals</Label>
              <Textarea
                id="investmentGoals"
                name="investmentGoals"
                placeholder="e.g., Long-term growth, passive income..."
                className="min-h-24"
                aria-describedby="goals-error"
              />
              <div id="goals-error" aria-live="polite" aria-atomic="true">
                {state.errors?.investmentGoals &&
                  state.errors.investmentGoals.map((error: string) => (
                    <p className="mt-2 text-sm text-destructive" key={error}>
                      {error}
                    </p>
                  ))}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline">Suggested Plan</CardTitle>
          <CardDescription>
            Here is the AI-generated diversification plan based on your input.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
        {showResult && state.plan ? (
            <div className="prose text-sm max-w-none">
                <p>{state.plan}</p>
            </div>
        ) : (
            <div className="text-center text-muted-foreground">
                <Bot className="mx-auto h-12 w-12" />
                <p>Your plan will appear here.</p>
            </div>
        )}
        </CardContent>
        {showResult && state.plan && (
            <CardFooter className="gap-2">
                <Button className="w-full" onClick={() => alert('Plan accepted!')}>Accept Plan</Button>
                <Button variant="outline" className="w-full">Edit Manually</Button>
                <Button variant="ghost" size="icon" onClick={handleReject}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
