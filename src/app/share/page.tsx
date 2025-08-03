'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/useTranslation';

const formSchema = z.object({
  name: z.string().optional(),
  title: z.string().min(5, 'Title must be at least 5 characters'),
  story: z.string().min(50, 'Story must be at least 50 characters'),
});

type FormData = z.infer<typeof formSchema>;

export default function ShareStoryPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      title: '',
      story: '',
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    // In a real app, you would send this data to a server.
    // For this demo, we'll just simulate a successful submission.
    console.log(data);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: t('share_success_message'),
      description: 'Your story is now under review.',
    });
    setIsSubmitted(true);
    form.reset();
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('share_title')}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{t('share_intro')}</p>
        </div>

        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('share_form_name')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('share_form_name_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('share_form_title')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('share_form_title_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="story"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('share_form_story')}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={t('share_form_story_placeholder')}
                          className="min-h-[200px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Submitting...' : t('share_form_submit')}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
