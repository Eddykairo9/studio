"use client";

import { 
  Settings, 
  Moon, 
  Sun, 
  Monitor, 
  User, 
  Bell, 
  Shield, 
  Smartphone,
  Check
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useTheme } from '@/components/theme-provider';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
        <p className="text-muted-foreground mt-1">Manage Carly General Hardware system preferences and theme.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Monitor className="h-5 w-5 text-primary" /> Appearance
            </CardTitle>
            <CardDescription>Customize the interface and theme of the application.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Switch between light and dark visual styles.</p>
              </div>
              <div className="flex items-center gap-2">
                {theme === 'light' ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-primary" />}
                <Switch 
                  checked={theme === 'dark'} 
                  onCheckedChange={toggleTheme} 
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Theme Presets</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button variant={theme === 'light' ? 'default' : 'outline'} className="justify-start gap-2" onClick={() => theme === 'dark' && toggleTheme()}>
                  <Sun className="h-4 w-4" /> Light
                  {theme === 'light' && <Check className="ml-auto h-4 w-4" />}
                </Button>
                <Button variant={theme === 'dark' ? 'default' : 'outline'} className="justify-start gap-2" onClick={() => theme === 'light' && toggleTheme()}>
                  <Moon className="h-4 w-4" /> Dark
                  {theme === 'dark' && <Check className="ml-auto h-4 w-4" />}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" /> Profile Settings
            </CardTitle>
            <CardDescription>Manage your administrator profile details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                JA
              </div>
              <div>
                <p className="font-medium">John Admin</p>
                <p className="text-sm text-muted-foreground">john@carlyhardware.com</p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto">Edit</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" /> Notifications
            </CardTitle>
            <CardDescription>Configure stock alerts and system messages.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Low Stock Email Alerts</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label>Weekly Performance Reports</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label>System Update Notifications</Label>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" /> Security
            </CardTitle>
            <CardDescription>Manage password and authentication settings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start gap-2">
              Change Admin Password
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              Two-Factor Authentication
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
