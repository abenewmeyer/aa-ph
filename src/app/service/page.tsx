
'use client';

import { useState } from 'react';
import { useForm, useFieldArray, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/useTranslation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, PlusCircle } from 'lucide-react';

const languageSchema = z.object({
  language: z.string().min(1),
  otherLanguage: z.string().optional(),
});

const formSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.string().email('Invalid email address'),
  languages: z.array(languageSchema).max(5).min(1, 'Please select at least one language.'),
}).refine(data => {
  return data.languages.every(lang => {
    if (lang.language === 'Other') {
      return lang.otherLanguage && lang.otherLanguage.length > 0;
    }
    return true;
  });
}, {
  message: 'Please specify the language for the "Other" option.',
  path: ['languages'],
});


type FormData = z.infer<typeof formSchema>;

export default function ServicePage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      phone: '',
      whatsapp: '',
      email: '',
      languages: [{ language: '', otherLanguage: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'languages',
  });
  
  const onSubmit: SubmitHandler<FormData> = async (data) => {
    console.log(data);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: 'Thank you for your interest!',
      description: 'We have received your information and will be in touch soon.',
    });
    form.reset();
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">Service Opportunities</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Interested in being of service? Please fill out the form below to let us know how you can help.
          </p>
        </div>

        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl><Input placeholder="Your first name" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl><Input type="email" placeholder="your.email@example.com" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl><Input placeholder="e.g., 0917..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>WhatsApp Number</FormLabel>
                        <FormControl><Input placeholder="Same as phone if applicable" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="space-y-4">
                  <FormLabel>Languages Spoken</FormLabel>
                  {fields.map((field, index) => (
                    <div key={field.id} className="flex items-end gap-2">
                        <div className="grid grid-cols-2 gap-2 flex-grow">
                             <FormField
                                control={form.control}
                                name={`languages.${index}.language`}
                                render={({ field }) => (
                                <FormItem>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                        <SelectValue placeholder="Select a language" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="English">English</SelectItem>
                                        <SelectItem value="Tagalog">Tagalog</SelectItem>
                                        <SelectItem value="Cebuano">Cebuano</SelectItem>
                                        <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            {form.watch(`languages.${index}.language`) === 'Other' && (
                                <FormField
                                    control={form.control}
                                    name={`languages.${index}.otherLanguage`}
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                        <Input placeholder="Please specify" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                            )}
                        </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => remove(index)}
                        disabled={fields.length === 1}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                   <FormMessage>{form.formState.errors.languages?.message}</FormMessage>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => append({ language: '', otherLanguage: '' })}
                    disabled={fields.length >= 5}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Language
                  </Button>
                </div>

                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Submitting...' : 'Submit Information'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
