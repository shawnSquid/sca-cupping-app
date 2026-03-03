import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/GlassCard";
import { getLoginUrl } from "@/const";
import { Coffee, Zap, BarChart3, Share2, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-secondary/20 blur-3xl" />
      </div>

      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-md sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Coffee className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">SCA Cupping</h1>
              <p className="text-xs text-muted-foreground font-medium">Professional Assessment</p>
            </div>
          </div>
          {isAuthenticated && (
            <div className="flex items-center gap-4 animate-fade-in-up">
              <span className="text-sm text-muted-foreground hidden sm:inline-block">
                Welcome, <span className="font-semibold text-foreground">{user?.name}</span>
              </span>
              <Button
                onClick={() => setLocation("/cupping")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-all"
              >
                Dashboard
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {isAuthenticated ? (
          // Authenticated View
          <div className="container py-16">
            <div className="max-w-5xl mx-auto">
              <div className="mb-16 text-center animate-fade-in-up">
                <h2 className="text-5xl font-bold text-foreground mb-6 tracking-tight">
                  Elevate Your <br />
                  <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-amber-600">
                    Coffee Experience
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                  Master the art of coffee evaluation with our professional SCA-compliant tools.
                  Precision, elegance, and data-driven insights in one place.
                </p>
                <Button
                  onClick={() => setLocation("/cupping")}
                  size="lg"
                  className="h-12 px-8 text-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all rounded-full"
                >
                  <Coffee className="w-5 h-5 mr-2" />
                  Start Cupping Session
                </Button>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                <GlassCard hoverEffect className="animate-fade-in-up delay-100">
                  <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center mb-4 text-orange-600 dark:text-orange-400">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Descriptive Assessment</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Evaluate aroma, flavor, aftertaste, acidity, sweetness, and body with precise sensory descriptors.
                  </p>
                </GlassCard>

                <GlassCard hoverEffect className="animate-fade-in-up delay-200">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Affective Scoring</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Rate quality impressions on a 1-9 scale. Our system automatically calculates the final SCA score.
                  </p>
                </GlassCard>

                <GlassCard hoverEffect className="animate-fade-in-up delay-300">
                  <div className="w-12 h-12 rounded-2xl bg-green-100 dark:bg-green-900/20 flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                    <Share2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Data Management</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Organize, track, and retrieve your cupping sessions with our robust cloud storage system.
                  </p>
                </GlassCard>

                <GlassCard hoverEffect className="animate-fade-in-up delay-300">
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400">
                    <Coffee className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">SCA Standards</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Fully compliant with the Specialty Coffee Association's Coffee Value Assessment protocols.
                  </p>
                </GlassCard>
              </div>

              {/* CTA */}
              <div className="relative rounded-3xl overflow-hidden animate-fade-in-up delay-300">
                <div className="absolute inset-0 bg-primary/90 z-0" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2561&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay z-0" />
                <div className="relative z-10 p-12 text-center">
                  <h3 className="text-3xl font-bold text-white mb-4">
                    Ready to taste the difference?
                  </h3>
                  <p className="text-white/90 mb-8 text-lg max-w-xl mx-auto">
                    Join thousands of coffee professionals using our platform to standardize their quality control.
                  </p>
                  <Button
                    onClick={() => setLocation("/cupping")}
                    size="lg"
                    variant="secondary"
                    className="h-12 px-8 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    Go to Dashboard <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Unauthenticated View
          <div className="container py-20">
            <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
              <div className="mb-12">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-amber-700 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary/30 rotate-3 hover:rotate-0 transition-transform duration-500">
                  <Coffee className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-5xl font-bold text-foreground mb-6 tracking-tight">
                  SCA Cupping App
                </h2>
                <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
                  The professional standard for coffee value assessment. <br />
                  Designed for cuppers, roasters, and quality control experts.
                </p>

                <Button
                  onClick={() => window.location.href = getLoginUrl()}
                  size="lg"
                  className="h-14 px-10 text-lg rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all"
                >
                  Login to Start
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>

              {/* Features Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20">
                <div className="p-6 rounded-2xl bg-background/50 border border-border/50 backdrop-blur-sm hover:bg-background/80 transition-colors">
                  <Zap className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">Precise Scoring</h3>
                  <p className="text-sm text-muted-foreground">Detailed sensory descriptors</p>
                </div>
                <div className="p-6 rounded-2xl bg-background/50 border border-border/50 backdrop-blur-sm hover:bg-background/80 transition-colors">
                  <BarChart3 className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">Auto Calculation</h3>
                  <p className="text-sm text-muted-foreground">Instant SCA score generation</p>
                </div>
                <div className="p-6 rounded-2xl bg-background/50 border border-border/50 backdrop-blur-sm hover:bg-background/80 transition-colors">
                  <Share2 className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">Cloud Sync</h3>
                  <p className="text-sm text-muted-foreground">Access data anywhere</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20 bg-background/50 backdrop-blur-sm">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p className="font-medium">SCA Cupping App • Powered by Manus</p>
          <p className="mt-2 opacity-70">© 2025 Coffee Quality Institute. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
