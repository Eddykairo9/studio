"use client";

import { useState } from 'react';
import { 
  Truck, 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  ExternalLink,
  MapPin,
  MoreVertical,
  UserPlus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockSuppliers } from '@/lib/mock-data';

export default function SuppliersPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSuppliers = mockSuppliers.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Supplier Directory</h1>
          <p className="text-muted-foreground mt-1">Manage vendor contacts and categories.</p>
        </div>
        <Button className="gap-2 bg-primary">
          <Plus className="h-4 w-4" />
          Add New Supplier
        </Button>
      </div>

      <div className="flex bg-white p-4 rounded-lg shadow-sm border">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search suppliers by name or category..." 
            className="pl-9 h-10 border-none bg-muted/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.id} className="group hover:shadow-md transition-all">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Truck className="h-6 w-6" />
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
              <CardTitle className="mt-4 text-xl">{supplier.name}</CardTitle>
              <Badge variant="secondary" className="w-fit font-normal mt-1">{supplier.category}</Badge>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <UserPlus className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-tight">Contact Person</p>
                    <p className="text-foreground font-medium">{supplier.contactPerson}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-tight">Email</p>
                    <p className="text-foreground font-medium">{supplier.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-tight">Phone</p>
                    <p className="text-foreground font-medium">{supplier.phone}</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-2 border-t mt-2">
              <Button variant="ghost" className="w-full text-primary gap-2 h-10 hover:bg-primary hover:text-white">
                View Catalog <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
