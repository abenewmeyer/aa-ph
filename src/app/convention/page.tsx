'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Printer, Mail, Calendar, MapPin, Info, Phone, Activity } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  zip: z.string().optional(),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  attendeeType: z.enum(['AA', 'Alanon', 'Guest'], {
    required_error: 'You need to select an attendee type.',
  }),
  registration: z.boolean().default(false),
  saturdayTicket: z.boolean().default(false),
  banquetDinner: z.boolean().default(false),
  donation: z.number().optional(),
  payment: z.string().optional(),
  date: z.string().optional(),
  roomNo: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const prices = {
  registration: 3500,
  saturdayTicket: 2500,
  banquetDinner: 1500,
};

const activities = [
    "Literature", "Archives", "Workshops", "Alcathons", "Panels", "Al-Anon", "Sobriety Countdown", "Fellowship", "Fun!"
];

export default function ConventionRegistrationPage() {
  const [total, setTotal] = useState(0);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      zip: '',
      email: '',
      phone: '',
      registration: false,
      saturdayTicket: false,
      banquetDinner: false,
    },
  });

  const { watch } = form;

  useEffect(() => {
    const subscription = watch((values) => {
      let currentTotal = 0;
      if (values.registration) currentTotal += prices.registration;
      if (values.saturdayTicket) currentTotal += prices.saturdayTicket;
      if (values.banquetDinner) currentTotal += prices.banquetDinner;
      if (values.donation) currentTotal += Number(values.donation);
      setTotal(currentTotal);
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <Card className="print:shadow-none print:border-none">
          <CardHeader className="text-center">
             <div className="flex justify-center items-center gap-4 mb-4">
                 <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-16 w-16 text-primary print:hidden"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                      <path d="M14.5 10.5 12 8l-2.5 2.5"></path><path d="M12 17v-8.5"></path>
                      <path d="m10 14 2 2.5 2-2.5"></path>
                </svg>
                <div className="print-header hidden print:block text-center">
                    <h1 className="text-2xl font-bold">REGISTRATION</h1>
                    <h2 className="text-lg font-semibold">Trudging the Road of Happy Destiny</h2>
                </div>
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight text-primary font-headline print:hidden">
              Trudging the Road of Happy Destiny
            </CardTitle>
            <CardDescription className="text-lg print:hidden">
                Join us for a weekend filled with inspiring speakers, insightful workshops, and meaningful connections.
            </CardDescription>
             <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted-foreground mt-4 text-sm">
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Friday, February 6 - Sunday, Feb 8, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>St. Benedict's Retreat House, Digos City</span>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Alert className="mb-8 print:hidden">
                <Mail className="h-4 w-4" />
                <AlertTitle>Instructions</AlertTitle>
                <AlertDescription>
                    Please fill out the form below. Once complete, click the "Print / Download Form" button to save it as a PDF or print it. For additional information contact +63 960 573 2219 or aaphilippinesgso@gmail.com.
                </AlertDescription>
            </Alert>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline text-xl"><Info className="h-5 w-5"/> About the Theme</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm text-muted-foreground">
                        <p><strong>"Trudge":</strong> This word suggests walking with purpose even when the path is challenging, slow, or exhausting. It's a determined and intentional walk forward.</p>
                        <p><strong>"The Road":</strong> This represents the long, ongoing journey of recovery and life after addressing addiction. It is a process that continues throughout life.</p>
                        <p><strong>"Happy Destiny":</strong> This is the envisioned outcome—a fulfilling, happy, and purposeful life. It's the goal that keeps people motivated.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline text-xl"><Activity className="h-5 w-5"/> Activities</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            {activities.map(act => <li key={act}>{act}</li>)}
                        </ul>
                    </CardContent>
                </Card>
            </div>


            <Form {...form}>
              <form className="space-y-8">
                <h3 className="text-2xl font-bold font-headline text-center text-primary">Registration Form</h3>
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                    <FormField control={form.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="city" render={({ field }) => ( <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="zip" render={({ field }) => ( <FormItem><FormLabel>ZIP</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                        control={form.control}
                        name="attendeeType"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                            <FormLabel>Please specify:</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 items-center">
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                    <FormControl><RadioGroupItem value="AA" /></FormControl>
                                    <FormLabel className="font-normal">AA</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                    <FormControl><RadioGroupItem value="Alanon" /></FormControl>
                                    <FormLabel className="font-normal">Alanon</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                    <FormControl><RadioGroupItem value="Guest" /></FormControl>
                                    <FormLabel className="font-normal">Guest</FormLabel>
                                </FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <Separator />

                <div className="space-y-4">
                    <FormLabel>Registration Options:</FormLabel>
                    <FormField
                        control={form.control}
                        name="registration"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                <div className="space-y-0.5">
                                    <FormLabel className="text-base">Early Registration (Includes Twin Sharing Room/Meals)</FormLabel>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-semibold">₱{prices.registration.toLocaleString()}</span>
                                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                </div>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="saturdayTicket"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                <div className="space-y-0.5">
                                    <FormLabel className="text-base">Saturday Ticket</FormLabel>
                                </div>
                                 <div className="flex items-center gap-4">
                                    <span className="font-semibold">₱{prices.saturdayTicket.toLocaleString()}</span>
                                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                </div>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="banquetDinner"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                <div className="space-y-0.5">
                                    <FormLabel className="text-base">Banquet Dinner</FormLabel>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-semibold">₱{prices.banquetDinner.toLocaleString()}</span>
                                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                </div>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="donation"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                <div className="space-y-0.5">
                                    <FormLabel className="text-base">Donation</FormLabel>
                                </div>
                                <FormControl>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₱</span>
                                        <Input type="number" placeholder="0" className="w-32 pl-7" {...field} onChange={e => field.onChange(e.target.value === '' ? undefined : Number(e.target.value))}/>
                                    </div>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>
                
                <Separator />
                
                <div className="flex justify-end items-center">
                    <div className="text-xl font-bold">
                        Total: <span className="text-primary">₱{total.toLocaleString()}</span>
                    </div>
                </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t print-show">
                    <FormItem><FormLabel>Payment:</FormLabel><FormControl><Input readOnly className="bg-muted" /></FormControl></FormItem>
                    <FormItem><FormLabel>Date:</FormLabel><FormControl><Input readOnly className="bg-muted"/></FormControl></FormItem>
                    <FormItem><FormLabel>Room No.</FormLabel><FormControl><Input readOnly className="bg-muted"/></FormControl></FormItem>
                    <FormItem><FormLabel>Total:</FormLabel><FormControl><Input value={`₱${total.toLocaleString()}`} readOnly className="bg-muted"/></FormControl></FormItem>
                 </div>

                <div className="flex justify-center pt-6 print:hidden">
                    <Button type="button" size="lg" onClick={handlePrint}>
                        <Printer className="mr-2 h-5 w-5" />
                        Print / Download Form
                    </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <style jsx global>{`
            @media print {
                body * {
                    visibility: hidden;
                }
                .printable-area, .printable-area * {
                    visibility: visible;
                }
                .printable-area {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                }
                .print\:hidden {
                    display: none;
                }
                .print\:block {
                    display: block;
                }
                .print\:show {
                    display: grid;
                }
                .bg-muted {
                    background-color: #f1f5f9 !important; /* Use a light gray for printing */
                }
            }
        `}</style>
        <div className="printable-area">
            {/* This div is used as the target for printing */}
        </div>

      </div>
    </div>
  );
}
