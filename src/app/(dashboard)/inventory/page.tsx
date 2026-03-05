"use client";

import { useState } from 'react';
import { 
  Zap, 
  History, 
  TrendingUp, 
  ArrowRight,
  RefreshCcw,
  Sparkles,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { mockProducts, mockSalesHistory } from '@/lib/mock-data';
import { recommendReorder, RecommendReorderOutput } from '@/ai/flows/intelligent-reorder-recommendation';
import { useToast } from '@/hooks/use-toast';

export default function InventoryPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<Record<string, RecommendReorderOutput>>({});
  const { toast } = useToast();

  const handleRecommend = async (productId: string) => {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;

    setLoading(productId);
    try {
      const result = await recommendReorder({
        productId: product.id,
        productName: product.name,
        unit: product.unit,
        currentStockLevel: product.stockLevel,
        reorderPoint: product.reorderPoint,
        supplierLeadTimeDays: 5,
        salesHistory: mockSalesHistory,
      });
      setRecommendations(prev => ({ ...prev, [productId]: result }));
    } catch (error) {
      toast({
        title: "AI Analysis Error",
        description: "Failed to generate recommendation. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Stock Management</h1>
        <p className="text-muted-foreground mt-1">Monitor levels and get AI-driven restocking advice.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockProducts.map((product) => {
          const isLow = product.stockLevel <= product.reorderPoint;
          const percentage = Math.min((product.stockLevel / (product.reorderPoint * 3)) * 100, 100);
          const aiRec = recommendations[product.id];

          return (
            <Card key={product.id} className={`relative overflow-hidden transition-all hover:shadow-lg ${isLow ? 'border-destructive/30 ring-1 ring-destructive/10' : ''}`}>
              {isLow && (
                <div className="absolute top-0 right-0 bg-destructive text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                  Low Stock
                </div>
              )}
              
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <CardDescription>Category: {product.category}</CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">Level: {product.stockLevel} / {product.reorderPoint * 3} {product.unit}</span>
                    <span className={isLow ? 'text-destructive font-bold' : 'text-primary'}>
                      {Math.round(percentage)}%
                    </span>
                  </div>
                  <Progress 
                    value={percentage} 
                    className={`h-2 ${isLow ? 'bg-destructive/10 [&>div]:bg-destructive' : '[&>div]:bg-primary'}`} 
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>Out of Stock</span>
                    <span>Safety Level: {product.reorderPoint} {product.unit}</span>
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <RefreshCcw className="h-3.5 w-3.5" /> Adjust
                  </Button>
                  <Button size="sm" className="w-full gap-2 bg-primary">
                    <History className="h-3.5 w-3.5" /> Log
                  </Button>
                </div>

                {aiRec && (
                  <div className="p-3 bg-accent/5 border border-accent/20 rounded-lg space-y-2 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-tight">
                      <Sparkles className="h-3 w-3" /> AI Recommendation
                    </div>
                    <div className="text-sm font-medium">
                      Order <span className="text-accent">{aiRec.suggestedReorderQuantity} {product.unit}</span> by <span className="text-accent">{aiRec.suggestedReorderDate}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed italic line-clamp-2">
                      "{aiRec.reasoning}"
                    </p>
                  </div>
                )}
              </CardContent>

              <CardFooter className="pt-0 pb-6 flex flex-col gap-2">
                <Button 
                  variant="ghost" 
                  className="w-full text-xs text-accent hover:text-accent hover:bg-accent/10 h-8 gap-2"
                  onClick={() => handleRecommend(product.id)}
                  disabled={loading === product.id}
                >
                  {loading === product.id ? (
                    <RefreshCcw className="h-3 w-3 animate-spin" />
                  ) : (
                    <Sparkles className="h-3 w-3" />
                  )}
                  {aiRec ? 'Refresh AI Recommendation' : 'Analyze with GenAI'}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}