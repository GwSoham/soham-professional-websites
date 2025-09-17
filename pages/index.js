import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { Textarea } from "../components/ui/Textarea";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[#FFD700]">Soham Salunkhe</h1>
          <p className="text-yellow-300 text-lg md:text-xl leading-relaxed">
            Professional Esports Athlete for Team Vitality. 3x State Champion and #5 in World Championships. Passionate about competitive gaming and strategy.
          </p>
          <div className="flex space-x-4">
            <Button>View Stats</Button>
            <Button variant="outline">Join My Stream</Button>
          </div>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0 relative">
          <img src="/profile.png" alt="Soham Salunkhe" className="rounded-3xl shadow-2xl w-full" />
        </div>
      </header>

      {/* Achievements Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-yellow-400 mb-6 text-center">Achievements & Stats</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader><CardTitle>Championships</CardTitle></CardHeader>
            <CardContent><CardDescription>3x State Champion, #5 World Championship</CardDescription></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Team</CardTitle></CardHeader>
            <CardContent><CardDescription>Team Vitality - Professional Roster</CardDescription></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>International</CardTitle></CardHeader>
            <CardContent><CardDescription>Multiple international tournament appearances</CardDescription></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Specialization</CardTitle></CardHeader>
            <CardContent><CardDescription>Competitive gaming, strategy, team coordination</CardDescription></CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Get In Touch</CardTitle>
            <CardDescription>Feel free to reach out for collaborations or just a friendly hello</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="teamvitalitysoham@gmail.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="What's this about?" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={5} placeholder="Your message here..." />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}