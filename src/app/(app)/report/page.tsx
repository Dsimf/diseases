"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import React from "react";

const symptomsList = [
  { id: "fever", label: "Fever" },
  { id: "cough", label: "Cough" },
  { id: "runny_nose", label: "Runny Nose" },
  { id: "headache", label: "Headache" },
  { id: "fatigue", label: "Fatigue" },
  { id: "rash", label: "Rash" },
];

const formSchema = z.object({
  location: z.string().min(1, { message: "Location is required." }),
  dateOfOnset: z.string().min(1, { message: "Date of onset is required." }),
  symptoms: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one symptom.",
  }),
  severityLevel: z.string().min(1, { message: "Severity level is required." }),
  additionalDetails: z.string().optional(),
  consent: z.boolean().default(false).refine(val => val === true, { message: "You must give consent to share information." }),
});

export default function ReportPage() {
  const { toast } = useToast();
  const { addAlerts } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "",
      dateOfOnset: "",
      symptoms: [],
      severityLevel: "Mild",
      additionalDetails: "",
      consent: true,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const report = {
      ...values,
      symptoms: values.symptoms.map(id => symptomsList.find(s => s.id === id)?.label || id)
    };
    
    try {
      const newOutbreaks = await addAlerts([report]);
      if (newOutbreaks && newOutbreaks.length > 0) {
        toast({
          title: "Outbreak Detected!",
          description: `AI found ${newOutbreaks.length} potential outbreak(s). Check the Alerts page for details.`,
          variant: "destructive",
          duration: 5000,
        });
        router.push('/alerts');
      } else {
        toast({
          title: "Report Submitted",
          description: "Thank you for your submission. No new outbreaks detected from your report.",
        });
        form.reset();
      }
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "An error occurred while submitting your report.",
      });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <div className="p-6">
      <PageHeader
        title="Report Symptoms"
        description="Help us detect potential outbreaks early by reporting symptoms"
      />
      <div className="max-w-2xl mx-auto">
        <Card className="card-gradient rounded-xl shadow-lg p-8 border-white/10">
          <CardContent className="p-0">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="location" render={({ field }) => (<FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="Enter your location" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name="dateOfOnset" render={({ field }) => (<FormItem><FormLabel>Date of Onset</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                
                <FormField
                  control={form.control}
                  name="symptoms"
                  render={() => (
                    <FormItem>
                      <FormLabel>Symptoms (Select all that apply)</FormLabel>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {symptomsList.map((item) => (
                          <FormField
                            key={item.id}
                            control={form.control}
                            name="symptoms"
                            render={({ field }) => (
                              <FormItem key={item.id} className="flex flex-row items-center space-x-3 space-y-0 p-3 glass-effect rounded-lg">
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
                                <FormLabel className="font-normal text-gray-300">{item.label}</FormLabel>
                              </FormItem>
                            )}
                          />
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField control={form.control} name="severityLevel" render={({ field }) => (<FormItem><FormLabel>Severity Level</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select severity" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Mild">Mild</SelectItem><SelectItem value="Moderate">Moderate</SelectItem><SelectItem value="Severe">Severe</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="additionalDetails" render={({ field }) => (<FormItem><FormLabel>Additional Details</FormLabel><FormControl><Textarea rows={4} placeholder="Describe your symptoms in detail..." {...field} /></FormControl><FormMessage /></FormItem>)} />

                <div>
                  <FormLabel>Upload Images (Optional)</FormLabel>
                  <div className="mt-2 border-2 border-dashed border-gray-600 rounded-xl p-6 text-center hover:border-primary transition-colors">
                    <input type="file" multiple accept="image/*" className="hidden" id="imageUpload" />
                    <label htmlFor="imageUpload" className="cursor-pointer">
                      <Upload className="mx-auto text-muted-foreground mb-2" />
                      <p className="text-foreground">Click to upload images</p>
                      <p className="text-muted-foreground text-sm">PNG, JPG up to 10MB</p>
                    </label>
                  </div>
                </div>

                <FormField control={form.control} name="consent" render={({ field }) => (<FormItem className="flex items-center space-x-3"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel className="text-sm font-normal text-muted-foreground">I consent to sharing this information with health authorities for outbreak monitoring</FormLabel><FormMessage /></FormItem>)} />

                <Button type="submit" className="w-full accent-gradient hover:scale-105 text-white font-semibold py-4 rounded-xl transition-all duration-300 shadow-lg" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Report"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
