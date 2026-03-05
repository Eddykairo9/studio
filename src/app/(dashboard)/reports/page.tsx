"use client";

import { useState } from 'react';
import { 
  BarChart3, 
  FileText, 
  Download, 
  Sparkles,
  Calendar,
  Filter,
  RefreshCw,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { summarizeReport, AIReportSummarizationOutput } from '@/ai/flows/ai-report-summarization-flow';
import { useToast } from '@/hooks/use-toast';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const salesData = [
  { name: 'Tools', value: 45000 },
  { name: 'Materials', value: 32000 },
  { name: 'Electrical', value: 28000 },
  { name: 'Plumbing', value: 15000 },
];

const COLORS = ['#6689CC', '#4B33CC', '#818CF8', '#C7D2FE'];

export default function ReportsPage() {
  const [summarizing, setSummarizing] = useState(false);
  const [summary, setSummary] = useState<AIReportSummarizationOutput | null>(null);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      // Simulation of report content
      const content = `Hardware Inventory Report Q1. Total products: 1200. Revenue: $120,500. 
        Top category: Tools (40%). 15 items frequently out of stock including drills and pine wood.
        Supplier lead times increased by 2 days on average.`;
      
      const result = await summarizeReport({
        reportContent: content,
        reportType: "Quarterly Inventory Performance"
      });
      setSummary(result);
    } catch (error) {
      toast({
        title: "AI Analysis Failed",
        description: "Could not generate report summary.",
        variant: "destructive"
      });
    } finally {
      setSummarizing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Business Reports</h1>
          <p className="text-muted-foreground mt-1">Analyze performance and inventory trends.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" /> Last 30 Days
          </Button>
          <Button className="gap-2 bg-primary">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Sales Distribution by Category</CardTitle>
            <CardDescription>Revenue distribution across primary hardware categories.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" fill="#6689CC" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Category Mix</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={salesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {salesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
          <div className="px-6 pb-6 space-y-2">
            {salesData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-semibold">{Math.round((item.value / 120000) * 100)}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="bg-white border-primary/20 shadow-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Sparkles className="h-5 w-5" /> AI Executive Summary
            </CardTitle>
            <CardDescription>Intelligent analysis of the current reporting period.</CardDescription>
          </div>
          <Button 
            onClick={handleSummarize} 
            disabled={summarizing}
            className="bg-accent hover:bg-accent/90 gap-2"
          >
            {summarizing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {summary ? 'Refresh Summary' : 'Generate Summary'}
          </Button>
        </CardHeader>
        <CardContent>
          {summary ? (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                <h4 className="font-bold text-primary mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                  Status Report
                </h4>
                <p className="text-foreground leading-relaxed">
                  {summary.summary}
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-bold text-accent mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                    Key Insights
                  </h4>
                  <ul className="space-y-2">
                    {summary.keyInsights.map((insight, i) => (
                      <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"></div>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="h-16 w-16 bg-muted/50 rounded-full flex items-center justify-center text-muted-foreground">
                <FileText className="h-8 w-8" />
              </div>
              <div className="max-w-xs">
                <p className="text-sm font-medium text-muted-foreground">No summary generated. Use the GenAI tool to analyze current business performance across all categories.</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}