import { ThemeToggle } from '@/components/theme-toggle'
import { Users, UserPlus, Calendar, Mail, Phone, Building } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Building className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">My8 CRM</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Welcome to Your Personal CRM
          </h2>
          <p className="text-muted-foreground">
            Manage your contacts, relationships, and business interactions all in one place.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-3">
              <UserPlus className="h-8 w-8 text-primary" />
              <h3 className="text-lg font-semibold text-card-foreground">Add Contact</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Add new contacts to your CRM database
            </p>
          </div>

          <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-3">
              <Users className="h-8 w-8 text-primary" />
              <h3 className="text-lg font-semibold text-card-foreground">View Contacts</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Browse and manage your contact list
            </p>
          </div>

          <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-3">
              <Calendar className="h-8 w-8 text-primary" />
              <h3 className="text-lg font-semibold text-card-foreground">Schedule Meeting</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Schedule meetings and appointments
            </p>
          </div>

          <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-3">
              <Mail className="h-8 w-8 text-primary" />
              <h3 className="text-lg font-semibold text-card-foreground">Send Email</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Send emails to your contacts
            </p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card border rounded-lg p-6">
          <h3 className="text-xl font-semibold text-card-foreground mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-muted rounded-md">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">Called John Doe</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-muted rounded-md">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">Sent email to Jane Smith</p>
                <p className="text-xs text-muted-foreground">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-muted rounded-md">
              <UserPlus className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">Added new contact: Mike Johnson</p>
                <p className="text-xs text-muted-foreground">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}