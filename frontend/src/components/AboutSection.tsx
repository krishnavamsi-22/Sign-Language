import { Heart, Globe, Sparkles, Users } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Accessibility First",
    description: "Making online content accessible for Deaf and hard-of-hearing communities worldwide.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Supporting multiple sign languages to bridge communication gaps across cultures.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered",
    description: "Leveraging cutting-edge machine learning for accurate and natural translations.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Built with input from the Deaf community to ensure authentic representation.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Breaking Barriers in{" "}
                <span className="gradient-text-accent">Communication</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                SignifyStream is on a mission to make online video content accessible to everyone. 
                We believe that language should never be a barrier to information, entertainment, or education.
              </p>
              <p className="text-muted-foreground">
                Our team combines expertise in AI, linguistics, and accessibility to build technology 
                that empowers the Deaf and hard-of-hearing community to access the same content as everyone else.
              </p>
            </div>

            {/* Prototype notice */}
            <div className="glass-card p-4 border-l-4 border-accent">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Note:</span> This is a prototype. 
                The interpreter panel currently uses placeholder content; future versions will 
                integrate real sign language generation models.
              </p>
            </div>
          </div>

          {/* Right Content - Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass-card p-6 hover-lift opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
