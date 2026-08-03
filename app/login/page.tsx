'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Shield, Lock, User, Eye, EyeOff, ArrowRight, Phone,
  KeyRound, Mail, CheckCircle2, ChevronRight,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { VILLAGE, ROLES } from '@/lib/data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Login successful! Redirecting to dashboard...');
    setTimeout(() => router.push('/dashboard'), 800);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
    toast.success('OTP sent to your registered mobile number');
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('OTP verified! Redirecting to dashboard...');
    setTimeout(() => router.push('/dashboard'), 800);
  };

  const handleOtpChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...otp];
    next[i] = v;
    setOtp(next);
    if (v && i < 5) {
      const el = document.getElementById(`otp-${i + 1}`);
      el?.focus();
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-8">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
            <Shield className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-bold">{VILLAGE.gramPanchayat}</h1>
          <p className="text-sm text-muted-foreground">e-Panchayat Portal · Secure Login</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>Access your panchayat account securely</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="password">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="password"><Lock className="mr-1.5 h-3.5 w-3.5" /> Password</TabsTrigger>
                <TabsTrigger value="otp"><Phone className="mr-1.5 h-3.5 w-3.5" /> OTP</TabsTrigger>
              </TabsList>

              {/* Password login */}
              <TabsContent value="password">
                <form onSubmit={handlePasswordLogin} className="mt-4 space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email or Mobile</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="email" placeholder="you@example.com" className="pl-9" required />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="pwd">Password</Label>
                      <button type="button" className="text-xs text-primary hover:underline">Forgot?</button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="pwd"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter password"
                        className="px-9"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded" /> Remember me on this device
                  </label>
                  <Button type="submit" size="lg" className="w-full">
                    Sign In <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </TabsContent>

              {/* OTP login */}
              <TabsContent value="otp">
                {!otpSent ? (
                  <form onSubmit={handleSendOtp} className="mt-4 space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="mobile">Registered Mobile Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input id="mobile" placeholder="10-digit mobile" maxLength={10} className="pl-9" required />
                      </div>
                    </div>
                    <Button type="submit" size="lg" className="w-full">
                      <KeyRound className="mr-2 h-4 w-4" /> Send OTP
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleOtpVerify} className="mt-4 space-y-4">
                    <div className="space-y-1.5">
                      <Label>Enter 6-digit OTP</Label>
                      <div className="flex justify-between gap-2">
                        {otp.map((d, i) => (
                          <Input
                            key={i}
                            id={`otp-${i}`}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={d}
                            onChange={(e) => handleOtpChange(i, e.target.value)}
                            className="h-12 w-12 text-center text-lg font-bold"
                          />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">OTP sent to your registered mobile. Valid for 5 minutes.</p>
                    </div>
                    <Button type="submit" size="lg" className="w-full">
                      <CheckCircle2 className="mr-2 h-4 w-4" /> Verify & Login
                    </Button>
                    <button type="button" onClick={() => setOtpSent(false)} className="w-full text-center text-xs text-primary hover:underline">
                      Change mobile number
                    </button>
                  </form>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="flex-col gap-3 border-t pt-4">
            <p className="text-center text-sm text-muted-foreground">
              New citizen? <a href="/dashboard" className="font-medium text-primary hover:underline">Register here</a>
            </p>
            <div className="w-full rounded-lg bg-muted p-3">
              <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Quick demo login (select role):</p>
              <div className="flex flex-wrap gap-1.5">
                {ROLES.slice(0, 5).map((r) => (
                  <button
                    key={r.id}
                    onClick={() => { toast.success(`Logged in as ${r.label}`); setTimeout(() => router.push('/dashboard'), 600); }}
                    className="rounded-full border border-border bg-card px-2.5 py-1 text-xs hover:bg-primary hover:text-primary-foreground"
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </CardFooter>
        </Card>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
          <Lock className="h-3 w-3" /> Secured with 256-bit encryption · 2FA ready
        </p>
      </div>
    </div>
  );
}
