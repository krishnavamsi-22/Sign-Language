import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Monitor, Hand } from "lucide-react";

export function HeroSection() {
  const scrollToTool = () => {
    const element = document.querySelector("#tool");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "4s" }} />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: "100px 100px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium opacity-0 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              AI-Powered Accessibility
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Transform Any Video into{" "}
              <span className="gradient-text">Sign Language</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Paste a YouTube link or upload your own video and view a sign language interpretation side by side. Making content accessible for everyone.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="xl" onClick={scrollToTool}>
                Start Converting
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="heroOutline" size="xl">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center lg:justify-start pt-4 opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">10K+</p>
                <p className="text-sm text-muted-foreground">Videos Converted</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">98%</p>
                <p className="text-sm text-muted-foreground">Accuracy Rate</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Languages</p>
              </div>
            </div>
          </div>

          {/* Right Content - Mockup */}
          <div className="relative opacity-0 animate-slide-in-right" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
              
              {/* Main mockup */}
              <div className="relative glass-card p-6 hover-lift">
                <div className="grid grid-cols-2 gap-4">
                  {/* Original Video Panel */}
                  <div className="bg-secondary/50 rounded-xl p-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Monitor className="h-4 w-4 text-primary" />
                      Original Video
                    </div>
                    <div className="aspect-video bg-background/50 rounded-lg flex items-center justify-center border border-border/50">
                      <div className="text-center">
                        <Play className="h-10 w-10 text-primary/50 mx-auto mb-2" />
                        <p className="text-xs text-muted-foreground">Video Preview</p>
                      </div>
                    </div>
                    <div className="h-1 bg-primary/30 rounded-full overflow-hidden">
                      <div className="h-full w-1/3 bg-primary rounded-full" />
                    </div>
                  </div>

                  {/* Sign Language Panel */}
                  <div className="bg-secondary/50 rounded-xl p-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Hand className="h-4 w-4 text-accent" />
                      Sign Language
                    </div>
                    <div className="aspect-video bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg flex items-center justify-center border border-border/50 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                      <div className="relative text-center">
                        <div className="w-12 h-12 rounded-full bg-accent/20 mx-auto mb-2 flex items-center justify-center">
                          <Hand className="h-6 w-6 text-accent" />
                        </div>
                        <p className="text-xs text-muted-foreground">Interpreter</p>
                      </div>
                    </div>
                    <div className="h-1 bg-accent/30 rounded-full overflow-hidden">
                      <div className="h-full w-1/3 bg-accent rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Sync indicator */}
                <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <span className="flex h-2 w-2 rounded-full bg-green-500" />
                  Videos synced
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 glass-card p-3 animate-float">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Waves className="h-4 w-4 text-primary" />
                </div>
                <span className="text-xs font-medium">AI Processing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Waves(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  );
}
