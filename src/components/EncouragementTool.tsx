'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormControl, FormField, FormItem, FormLabel, FormDescription } from '@/components/ui/form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { generateEncouragementMessage } from '@/ai/flows/generate-encouragement-message';
import { useTranslation } from '@/hooks/useTranslation';

export function EncouragementTool() {
  const { t } = useTranslation();
  
  const goals = [
    { id: 'goal1', label: t('encouragement_goal1') },
    { id: 'goal2', label: t('encouragement_goal2') },
    { id: 'goal3', label: t('encouragement_goal3') },
    { id: 'goal4', label: t('encouragement_goal4') },
  ];

  const formSchema = z.object({
    goals: z.array(z.string()).refine((value) => value.some((item) => item), {
      message: 'You have to select at least one goal.',
    }),
    story: z.string().min(10, {
      message: 'Please share a little more, at least 10 characters.',
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      goals: [],
      story: '',
    },
  });

  const [isLoading, setIsLoading] = useState(false);
  const [encouragement, setEncouragement] = useState('');

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setEncouragement('');
    try {
      const selectedGoals = data.goals.map(id => goals.find(g => g.id === id)?.label).filter(Boolean);
      const result = await generateEncouragementMessage({
        sobrietyGoals: selectedGoals.join(', '),
        sharedStory: data.story,
      });
      setEncouragement(result.encouragementMessage);
    } catch (error) {
      console.error('Failed to generate encouragement:', error);
      setEncouragement('Sorry, I had trouble generating a message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="goals"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">{t('encouragement_goals_label')}</FormLabel>
                  </div>
                  {goals.map((item) => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name="goals"
                      render={({ field }) => {
                        return (
                          <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(item.id)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, item.id])
                                    : field.onChange(field.value?.filter((value) => value !== item.id));
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">{item.label}</FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="story"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">{t('encouragement_story_label')}</FormLabel>
                  <FormControl>
                    <Textarea placeholder={t('encouragement_story_placeholder')} {...field} />
                  </FormControl>
                  <FormDescription>
                    This will be sent to our AI to generate a message.
                  </FormDescription>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('encouragement_button_loading')}
                </>
              ) : (
                t('encouragement_button_idle')
              )}
            </Button>
          </form>
        </Form>
        
        {(isLoading || encouragement) && (
            <div className="mt-8">
                <h3 className="text-lg font-semibold text-primary mb-4">{t('encouragement_response_title')}</h3>
                <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="p-6">
                        {isLoading ? (
                            <div className="flex items-center space-x-3">
                                <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                                <p className="text-muted-foreground italic">Generating your personal message...</p>
                            </div>
                        ) : (
                            <p className="whitespace-pre-wrap">{encouragement}</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
