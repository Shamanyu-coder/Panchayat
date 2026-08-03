'use client';

import {
  Wallet, TrendingUp, TrendingDown, IndianRupee, Receipt, Landmark,
  PiggyBank, FileText, Download, Building, Droplet, Zap, ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHero, SectionHeader } from '@/components/page-hero';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { FINANCE, ASSETS, PAYMENTS } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function FinancePage() {
  return (
    <div className="animate-fade-in">
      <PageHero
        title="Finance & Budget"
        subtitle="Transparent income, expenditure, taxes and asset management"
        icon={Wallet}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Finance' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <FinanceKpi label="Total Budget" value={`₹${FINANCE.totalBudget}L`} icon={Landmark} trend="+5.2%" up />
          <FinanceKpi label="Total Income" value={`₹${FINANCE.totalIncome}L`} icon={TrendingUp} trend="+8.4%" up />
          <FinanceKpi label="Total Expense" value={`₹${FINANCE.totalExpense}L`} icon={TrendingDown} trend="+3.1%" up={false} />
          <FinanceKpi label="Balance" value={`₹${FINANCE.balance}L`} icon={PiggyBank} trend="Healthy" up />
        </div>

        {/* Tax collection */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Property Tax Collected</p>
                  <p className="text-2xl font-bold">₹{FINANCE.taxCollected}L</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-success/10 text-success"><Receipt className="h-5 w-5" /></div>
              </div>
              <Progress value={80} className="mt-3 h-2" />
              <p className="mt-1.5 text-xs text-muted-foreground">80% of target collected · ₹{FINANCE.taxPending}L pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Water Charges Collected</p>
                  <p className="text-2xl font-bold">₹9.2L</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500"><Droplet className="h-5 w-5" /></div>
              </div>
              <Progress value={65} className="mt-3 h-2" />
              <p className="mt-1.5 text-xs text-muted-foreground">65% of target collected · ₹4.9L pending</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="mt-8">
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="income">Income</TabsTrigger>
            <TabsTrigger value="expense">Expense</TabsTrigger>
            <TabsTrigger value="assets">Assets</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader><CardTitle className="text-base">Monthly Income vs Expense</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={FINANCE.monthly}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="income" name="Income (₹L)" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="expense" name="Expense (₹L)" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Cumulative Cash Flow</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={FINANCE.monthly.reduce((acc, m, i) => {
                      const prev = i > 0 ? acc[i - 1].cumulative : 0;
                      acc.push({ month: m.month, cumulative: prev + (m.income - m.expense) });
                      return acc;
                    }, [] as { month: string; cumulative: number }[])}>
                      <defs>
                        <linearGradient id="cashGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                      <Area dataKey="cumulative" name="Net (₹L)" stroke="hsl(var(--primary))" fill="url(#cashGrad)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent payments */}
            <Card className="mt-6">
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle className="text-base">Recent Payments</CardTitle>
                <Button variant="outline" size="sm"><Download className="mr-2 h-3.5 w-3.5" /> Export</Button>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-xs text-muted-foreground">
                        <th className="pb-2 font-medium">Receipt ID</th>
                        <th className="pb-2 font-medium">Type</th>
                        <th className="pb-2 font-medium">Citizen</th>
                        <th className="pb-2 font-medium">Amount</th>
                        <th className="pb-2 font-medium">Date</th>
                        <th className="pb-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PAYMENTS.map((p) => (
                        <tr key={p.id} className="border-b last:border-0">
                          <td className="py-2.5 font-mono text-xs">{p.id}</td>
                          <td className="py-2.5">{p.type}</td>
                          <td className="py-2.5">{p.citizen}</td>
                          <td className="py-2.5 font-semibold">₹{p.amount.toLocaleString()}</td>
                          <td className="py-2.5 text-muted-foreground">{p.date}</td>
                          <td className="py-2.5">
                            <Badge variant={p.status === 'success' ? 'default' : 'secondary'} className={cn(p.status === 'success' && 'bg-success text-success-foreground')}>
                              {p.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Income */}
          <TabsContent value="income" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader><CardTitle className="text-base">Income Sources</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={FINANCE.income} dataKey="amount" nameKey="source" cx="50%" cy="50%" outerRadius={100} label={({ amount }) => `₹${amount}L`}>
                        {FINANCE.income.map((d, i) => <Cell key={i} fill={`hsl(var(--${d.color}))`} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Breakdown</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {FINANCE.income.map((s) => (
                    <div key={s.source} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={cn('h-3 w-3 rounded-full')} style={{ background: `hsl(var(--${s.color}))` }} />
                        <span className="text-sm">{s.source}</span>
                      </div>
                      <span className="font-semibold">₹{s.amount}L</span>
                    </div>
                  ))}
                  <div className="border-t pt-3 flex items-center justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold">₹{FINANCE.income.reduce((s, i) => s + i.amount, 0)}L</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Expense */}
          <TabsContent value="expense" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader><CardTitle className="text-base">Expense Heads</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={FINANCE.expense} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis dataKey="head" type="category" tick={{ fontSize: 11 }} width={100} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                      <Bar dataKey="amount" name="₹L" fill="hsl(var(--destructive))" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Breakdown</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {FINANCE.expense.map((e) => (
                    <div key={e.head}>
                      <div className="flex items-center justify-between text-sm">
                        <span>{e.head}</span>
                        <span className="font-semibold">₹{e.amount}L</span>
                      </div>
                      <Progress value={(e.amount / FINANCE.totalExpense) * 100} className="mt-1 h-1.5" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Assets */}
          <TabsContent value="assets" className="mt-6">
            <Card>
              <CardHeader><CardTitle className="text-base">Asset Register</CardTitle><CardDescription>Panchayat-owned assets and their valuation</CardDescription></CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-xs text-muted-foreground">
                        <th className="pb-2 font-medium">ID</th>
                        <th className="pb-2 font-medium">Asset</th>
                        <th className="pb-2 font-medium">Category</th>
                        <th className="pb-2 font-medium">Value (₹L)</th>
                        <th className="pb-2 font-medium">Condition</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ASSETS.map((a) => (
                        <tr key={a.id} className="border-b last:border-0">
                          <td className="py-2.5 font-mono text-xs">{a.id}</td>
                          <td className="py-2.5 font-medium">{a.name}</td>
                          <td className="py-2.5 text-muted-foreground">{a.category}</td>
                          <td className="py-2.5 font-semibold">₹{a.value}L</td>
                          <td className="py-2.5">
                            <Badge variant="outline" className={cn(
                              a.condition === 'New' && 'bg-success/10 text-success',
                              a.condition === 'Good' && 'bg-blue-500/10 text-blue-500',
                              a.condition === 'Fair' && 'bg-amber-500/10 text-amber-600'
                            )}>{a.condition}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2">
                        <td colSpan={3} className="pt-3 font-semibold">Total Asset Value</td>
                        <td className="pt-3 font-bold">₹{ASSETS.reduce((s, a) => s + a.value, 0)}L</td>
                        <td></td>
                      </tr>
                    </tfoot>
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

function FinanceKpi({ label, value, icon: Icon, trend, up }: { label: string; value: string; icon: React.ComponentType<{ className?: string }>; trend: string; up: boolean }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
          <span className={cn('flex items-center gap-0.5 text-xs font-medium', up ? 'text-success' : 'text-destructive')}>
            {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{trend}
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}
