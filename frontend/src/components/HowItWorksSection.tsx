import { Link, Mic, FileText, Hand } from "lucide-react";

const steps = [
  {
    icon: Link,
    title: "Paste or Upload",
    description: "Paste a YouTube link or upload your video file directly to our platform.",
    color: "primary",
  },
  {
    icon: Mic,
    title: "Speech Recognition",
    description: "We extract the spoken English using advanced speech-to-text AI technology.",
    color: "cyan",
  },
  {
    icon: FileText,
    title: "Gloss Conversion",
    description: "We convert the English transcript into sign language gloss notation.",
    color: "accent",
  },
  {
    icon: Hand,
    title: "Render Interpreter",
    description: "We generate a sign language interpreter video synced to your content.",
    color: "primary",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered pipeline converts spoken content into sign language in four simple steps.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-border to-transparent z-0" />
                )}

                <div className="glass-card p-6 h-full hover-lift group relative z-10">
                  {/* Step number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                      step.color === "primary"
                        ? "bg-primary/20"
                        : step.color === "accent"
                        ? "bg-accent/20"
                        : "bg-cyan-500/20"
                    }`}
                  >
                    <step.icon
                      className={`h-7 w-7 ${
                        step.color === "primary"
                          ? "text-primary"
                          : step.color === "accent"
                          ? "text-accent"
                          : "text-cyan-400"
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-primary/50" />
            <span>Powered by AI</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-primary/50" />
          </div>
        </div>
      </div>
    </section>
  );
}
