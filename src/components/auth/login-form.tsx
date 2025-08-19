"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { Hospital } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Checkbox } from "../ui/checkbox";

const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export function LoginForm() {
  const { toast } = useToast();
  const { login } = useAuth();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const success = login(values.email, values.password);
    if (success) {
      toast({
        title: "Login Successful",
        description: "Welcome back!",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid email or password. Please use a demo account.",
      });
    }
  }

  const fillLogin = (email: string, pass: string) => {
    form.setValue("email", email);
    form.setValue("password", pass);
  };

  return (
    <Card className="card-gradient rounded-2xl shadow-2xl p-4 w-full max-w-md border-white/10">
      <CardHeader className="text-center">
        <div className="w-16 h-16 accent-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg ring-4 ring-primary/20">
          <Hospital className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white neon-text">Welcome Back</h2>
        <p className="text-muted-foreground mt-2">Sign in to your account</p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Enter your password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
              <h4 className="text-white font-medium mb-2">Demo Accounts:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Public User:</span>
                  <Button type="button" variant="link" className="p-0 h-auto text-primary" onClick={() => fillLogin('user@demo.com', 'password')}>user@demo.com</Button>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Health Official:</span>
                  <Button type="button" variant="link" className="p-0 h-auto text-primary" onClick={() => fillLogin('health@demo.com', 'password')}>health@demo.com</Button>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Administrator:</span>
                  <Button type="button" variant="link" className="p-0 h-auto text-primary" onClick={() => fillLogin('admin@demo.com', 'password')}>admin@demo.com</Button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember-me" />
                <label htmlFor="remember-me" className="text-sm text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Remember me</label>
              </div>
              <Link href="#" className="text-sm text-primary hover:underline">Forgot password?</Link>
            </div>

            <Button type="submit" className="w-full accent-gradient hover:scale-105 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-primary/40">
              Sign In
            </Button>
          </form>
        </Form>
        <div className="mt-6 text-center">
          <p className="text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
