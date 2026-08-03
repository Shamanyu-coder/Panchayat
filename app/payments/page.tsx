'use client';

import { useState } from 'react';
import {
  Wallet, CreditCard, Building, IndianRupee, Receipt, Download,
  CheckCircle2, Clock, Search, Filter, Landmark, Droplet,
  FileText, Heart, ArrowRight, QrCode,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { PAYMENTS } from '@/lib/data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const PAYMENT_TYPES = [
  { id: 'property_tax', name: 'Property Tax', icon: Building, desc: 'Annual property tax', placeholder: '₹1,200 - ₹5,000' },
  { id: 'water_bill', name: 'Water Bill', icon: Droplet, desc: 'Quarterly water charges', placeholder: '₹200 - ₹800' },
  { id: 'cert_fee', name: 'Certificate Fee', icon: FileText, desc: 'Birth, income, residence etc.', placeholder: '₹20 - ₹50' },
  { id: 'app_fee', name: 'Application Fee', icon: Receipt, desc: 'Service application fees', placeholder: '₹0 - ₹500' },
  { id: 'donation', name: 'Donation', icon: Heart, desc: 'Contribute to village development', placeholder: 'Any amount' },
];

const PAYMENT_METHODS = [
  { id: 'upi', name: 'UPI', icon: QrCode, desc: 'GPay, PhonePe, Paytm' },
  { id: 'card', name: 'Debit/Credit Card', icon: CreditCard, desc: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', name: 'Net Banking', icon: Landmark, desc: 'All major banks' },
];

export default function PaymentsPage() {
  const [selectedType, setSelectedType] = useState(PAYMENT_TYPES[0]);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('upi');
  const [paid, setPaid] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setPaid(true);
    toast.success('Payment successful! Receipt generated.');
  };

  if (paid) {
    return (
      <div className="animate-fade-in">
        <PageHero title="Payments" subtitle="Pay taxes, bills and fees online" icon={Wallet} breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Payments' }]} />
        <div className="mx-auto max-w-lg px-4 py-8">
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-xl font-bold">Payment Successful!</h2>
              <div className="mt-4 rounded-lg border border-border p-4 text-left">
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Receipt ID</span><span className="font-mono font-semibold">RCPT-2026-{Math.floor(1000 + Math.random() * 9000)}</span></div>
                <div className="mt-2 flex justify-between text-sm"><span className="text-muted-foreground">Type</span><span className="font-semibold">{selectedType.name}</span></div>
                <div className="mt-2 flex justify-between text-sm"><span className="text-muted-foreground">Amount</span><span className="font-semibold">₹{Number(amount).toLocaleString()}</span></div>
                <div className="mt-2 flex justify-between text-sm"><span className="text-muted-foreground">Method</span><span className="font-semibold capitalize">{method}</span></div>
                <div className="mt-2 flex justify-between text-sm"><span className="text-muted-foreground">Date</span><span className="font-semibold">{new Date().toLocaleDateString('en-IN')}</span></div>
                <div className="mt-2 flex justify-between text-sm"><span className="text-muted-foreground">Status</span><Badge className="bg-success text-success-foreground text-xs">Success</Badge></div>
              </div>
              <div className="mt-6 flex gap-3">
                <Button className="flex-1"><Download className="mr-2 h-4 w-4" /> Download Receipt</Button>
                <Button variant="outline" className="flex-1" onClick={() => { setPaid(false); setAmount(''); }}>New Payment</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Payments"
        subtitle="Pay property tax, water bills, certificate fees and more"
        icon={Wallet}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Payments' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Tabs defaultValue="pay" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="pay">Make Payment</TabsTrigger>
            <TabsTrigger value="history">Payment History</TabsTrigger>
          </TabsList>

          {/* Make Payment */}
          <TabsContent value="pay" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Type selection */}
              <div>
                <SectionHeader title="Select Payment Type" />
                <div className="mt-4 space-y-2">
                  {PAYMENT_TYPES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedType(t)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all',
                        selectedType.id === t.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:bg-muted'
                      )}
                    >
                      <div className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-lg',
                        selectedType.id === t.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      )}>
                        <t.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.desc}</p>
                      </div>
                      {selectedType.id === t.id && <CheckCircle2 className="h-4 w-4 text-primary" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">{selectedType.name} Payment</CardTitle>
                    <CardDescription>{selectedType.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handlePay} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <Label htmlFor="pid">Property / Account ID</Label>
                          <Input id="pid" placeholder="e.g. PT-2026-0142" />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="amt">Amount (₹) *</Label>
                          <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                              id="amt"
                              type="number"
                              placeholder={selectedType.placeholder}
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                              className="pl-9"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {selectedType.id === 'property_tax' && (
                        <div className="rounded-lg bg-success/10 p-3 text-sm">
                          <p className="font-semibold text-success">5% Early Bird Rebate Active!</p>
                          <p className="text-xs text-muted-foreground">Pay before August 31 and save 5% on your property tax.</p>
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label>Payment Method</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {PAYMENT_METHODS.map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setMethod(m.id)}
                              className={cn(
                                'flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center transition-all',
                                method === m.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border hover:bg-muted'
                              )}
                            >
                              <m.icon className={cn('h-5 w-5', method === m.id ? 'text-primary' : 'text-muted-foreground')} />
                              <p className="text-xs font-medium">{m.name}</p>
                              <p className="text-[10px] text-muted-foreground">{m.desc}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      {method === 'upi' && (
                        <div className="flex flex-col items-center rounded-lg bg-muted p-4">
                          <QrCode className="h-24 w-24 text-foreground" />
                          <p className="mt-2 text-xs text-muted-foreground">Scan with any UPI app to pay ₹{amount || '0'}</p>
                        </div>
                      )}

                      <div className="flex items-center justify-between rounded-lg border border-border p-3">
                        <span className="text-sm text-muted-foreground">Total Payable</span>
                        <span className="text-xl font-bold">₹{amount ? Number(amount).toLocaleString() : '0'}</span>
                      </div>

                      <Button type="submit" size="lg" className="w-full" disabled={!amount}>
                        Pay Now <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      <p className="text-center text-xs text-muted-foreground">
                        <Shield className="mr-1 inline h-3 w-3" /> Secured by 256-bit SSL encryption
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Payment History */}
          <TabsContent value="history" className="mt-6">
            <div className="flex items-center justify-between">
              <div className="relative w-full max-w-xs">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search by receipt ID..." className="pl-9" />
              </div>
              <Button variant="outline" size="sm"><Download className="mr-2 h-3.5 w-3.5" /> Export History</Button>
            </div>
            <Card className="mt-4">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-xs text-muted-foreground">
                        <th className="px-4 py-3 font-medium">Receipt ID</th>
                        <th className="px-4 py-3 font-medium">Type</th>
                        <th className="px-4 py-3 font-medium">Citizen</th>
                        <th className="px-4 py-3 font-medium">Amount</th>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PAYMENTS.map((p) => (
                        <tr key={p.id} className="border-b last:border-0 hover:bg-muted/50">
                          <td className="px-4 py-3 font-mono text-xs">{p.id}</td>
                          <td className="px-4 py-3">{p.type}</td>
                          <td className="px-4 py-3">{p.citizen}</td>
                          <td className="px-4 py-3 font-semibold">₹{p.amount.toLocaleString()}</td>
                          <td className="px-4 py-3 text-muted-foreground">{p.date}</td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className={cn('text-xs', p.status === 'success' ? 'bg-success/10 text-success' : 'bg-amber-500/10 text-amber-600')}>
                              {p.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <Button variant="ghost" size="sm" onClick={() => toast.success('Receipt downloaded')}><Download className="h-3.5 w-3.5" /></Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function Shield({ className }: { className?: string }) {
  return <CheckCircle2 className={className} />;
}
