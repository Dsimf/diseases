import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { BookOpen, Video, FileText, Scale, Phone, Mail } from 'lucide-react';


const faqs = [
    {
      question: 'How do I report symptoms?',
      answer: 'Navigate to the "Report Symptoms" page, fill out the form with your location, symptoms, and any additional details. Our AI will validate your report.',
    },
    {
      question: 'Is my personal information secure?',
      answer: 'Yes, all data is encrypted and stored securely. We only share anonymized data with health authorities for outbreak monitoring.',
    },
    {
      question: 'How accurate is the AI detection?',
      answer: 'Our AI system has a high accuracy rate and is continuously improved with new data and medical expertise.',
    },
    {
      question: 'What happens after I submit a report?',
      answer: 'Your report is analyzed by AI, then reviewed by health officials. If verified, it contributes to outbreak monitoring and alerts.',
    },
];

const quickLinks = [
    { title: 'User Guide', icon: <BookOpen className="mr-2 h-4 w-4 text-primary" /> },
    { title: 'Video Tutorials', icon: <Video className="mr-2 h-4 w-4 text-primary" /> },
    { title: 'Privacy Policy', icon: <FileText className="mr-2 h-4 w-4 text-primary" /> },
    { title: 'Terms of Service', icon: <Scale className="mr-2 h-4 w-4 text-primary" /> },
]

export default function HelpPage() {
    return (
        <div className="p-6">
            <PageHeader
                title="Help & Support"
                description="Get assistance and learn how to use the HealthPulse App"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="card-gradient rounded-xl shadow-lg border-white/10">
                    <CardHeader><CardTitle>Frequently Asked Questions</CardTitle></CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                            {faqs.map((faq, i) => (
                                <AccordionItem value={`item-${i}`} key={i} className="glass-effect rounded-lg mb-2 px-4 border-b-0">
                                    <AccordionTrigger className="hover:no-underline">{faq.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>
                <div className="space-y-6">
                    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
                        <CardHeader><CardTitle>Contact Support</CardTitle></CardHeader>
                        <CardContent>
                            <form className="space-y-4">
                                <div><Label htmlFor="subject">Subject</Label><Input id="subject" placeholder="Technical Issue" /></div>
                                <div><Label htmlFor="message">Message</Label><Textarea id="message" placeholder="Describe your issue or question..." /></div>
                                <Button className="w-full accent-gradient hover:scale-105">Send Message</Button>
                            </form>
                        </CardContent>
                    </Card>
                    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
                        <CardHeader><CardTitle>Quick Links</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            {quickLinks.map(link => (
                                <Button key={link.title} asChild variant="secondary" className="w-full justify-start glass-effect">
                                    <Link href="#">{link.icon} {link.title}</Link>
                                </Button>
                            ))}
                        </CardContent>
                    </Card>
                     <Card className="card-gradient rounded-xl shadow-lg border-destructive/20">
                        <CardHeader><CardTitle>Emergency Contact</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-muted-foreground text-sm">For urgent health emergencies, contact your local emergency services immediately.</p>
                            <div className="space-y-3">
                                <div className="flex items-center space-x-3 text-sm">
                                    <Phone className="w-4 h-4 text-destructive"/>
                                    <span className="text-white">Emergency: 911</span>
                                </div>
                                <div className="flex items-center space-x-3 text-sm">
                                    <Phone className="w-4 h-4 text-primary"/>
                                    <span className="text-white">Health Dept: (555) 123-4567</span>
                                </div>
                                <div className="flex items-center space-x-3 text-sm">
                                    <Mail className="w-4 h-4 text-accent"/>
                                    <span className="text-white">24/7 Support: support@outbreaktracker.com</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
