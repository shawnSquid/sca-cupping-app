import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GlassCard } from "@/components/ui/GlassCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useRoute, useLocation } from "wouter";
import { Loader2, ChevronLeft, Plus, Calendar, Target, BarChart2, FileText, Award } from "lucide-react";

export default function CuppingDetail() {
  const [match, params] = useRoute("/cupping/:sessionId");
  const [, setLocation] = useLocation();
  const sessionId = params?.sessionId ? parseInt(params.sessionId) : null;

  const { data: session, isLoading: isLoadingSession } = trpc.cupping.getSession.useQuery(
    { sessionId: sessionId || 0 },
    { enabled: !!sessionId }
  );

  const { data: descriptiveAssessments, isLoading: isLoadingDescriptive } =
    trpc.cupping.getDescriptiveAssessments.useQuery(
      { sessionId: sessionId || 0 },
      { enabled: !!sessionId }
    );

  const { data: affectiveAssessments, isLoading: isLoadingAffective } =
    trpc.cupping.getAffectiveAssessments.useQuery(
      { sessionId: sessionId || 0 },
      { enabled: !!sessionId }
    );

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <GlassCard className="w-full max-w-md text-center py-12">
          <p className="text-muted-foreground mb-6 text-lg">Invalid Session ID</p>
          <Button onClick={() => setLocation("/")} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Return Home
          </Button>
        </GlassCard>
      </div>
    );
  }

  if (isLoadingSession) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <GlassCard className="w-full max-w-md text-center py-12">
          <p className="text-muted-foreground mb-6 text-lg">Session not found</p>
          <Button onClick={() => setLocation("/")} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Return Home
          </Button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="container py-8">
        <div className="mb-8 flex items-center gap-4 animate-fade-in-up">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/cupping")}
            className="rounded-full hover:bg-background/50"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-bold text-foreground tracking-tight">{session.evaluatorName}</h1>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                Session #{sessionId}
              </span>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground text-sm">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {session.date}
              </span>
              {session.purpose && (
                <span className="flex items-center gap-1">
                  <Target className="w-4 h-4" />
                  {session.purpose}
                </span>
              )}
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full animate-fade-in-up delay-100">
          <TabsList className="grid w-full grid-cols-4 bg-background/40 backdrop-blur-sm border border-border/40 p-1 rounded-xl mb-8">
            <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Overview</TabsTrigger>
            <TabsTrigger value="descriptive" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Descriptive</TabsTrigger>
            <TabsTrigger value="affective" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Affective</TabsTrigger>
            <TabsTrigger value="compare" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Compare</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard className="h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20 text-blue-600">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold">Session Details</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-background/40">
                    <span className="text-sm text-muted-foreground">Evaluator</span>
                    <span className="font-medium">{session.evaluatorName}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-background/40">
                    <span className="text-sm text-muted-foreground">Date</span>
                    <span className="font-medium">{session.date}</span>
                  </div>
                  {session.purpose && (
                    <div className="flex justify-between items-center p-3 rounded-lg bg-background/40">
                      <span className="text-sm text-muted-foreground">Purpose</span>
                      <span className="font-medium">{session.purpose}</span>
                    </div>
                  )}
                </div>
              </GlassCard>

              <GlassCard className="h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20 text-purple-600">
                    <BarChart2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold">Quick Stats</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-background/40 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Descriptive</p>
                    <p className="text-3xl font-bold text-primary">
                      {descriptiveAssessments?.length || 0}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Samples</p>
                  </div>
                  <div className="p-4 rounded-xl bg-background/40 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Affective</p>
                    <p className="text-3xl font-bold text-primary">
                      {affectiveAssessments?.length || 0}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Samples</p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </TabsContent>

          {/* Descriptive Tab */}
          <TabsContent value="descriptive" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold tracking-tight">Descriptive Assessments</h2>
              <Button
                onClick={() => setLocation(`/cupping/${sessionId}/descriptive`)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Sample
              </Button>
            </div>

            {isLoadingDescriptive ? (
              <div className="grid grid-cols-1 gap-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-32 rounded-xl bg-muted/20 animate-pulse" />
                ))}
              </div>
            ) : descriptiveAssessments && descriptiveAssessments.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {descriptiveAssessments.map((assessment) => (
                  <GlassCard key={assessment.id} hoverEffect className="border-l-4 border-l-primary">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
                      <div>
                        <h3 className="text-lg font-bold flex items-center gap-2">
                          Sample {assessment.sampleNumber}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {new Date(assessment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-3 rounded-lg bg-background/40">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Fragrance</p>
                        <div className="flex items-end gap-1">
                          <span className="text-xl font-bold text-primary">{assessment.fragranceIntensity}</span>
                          <span className="text-xs text-muted-foreground mb-1">/10</span>
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-background/40">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Aroma</p>
                        <div className="flex items-end gap-1">
                          <span className="text-xl font-bold text-primary">{assessment.aromaIntensity}</span>
                          <span className="text-xs text-muted-foreground mb-1">/10</span>
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-background/40">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Flavor</p>
                        <div className="flex items-end gap-1">
                          <span className="text-xl font-bold text-primary">{assessment.flavorIntensity}</span>
                          <span className="text-xs text-muted-foreground mb-1">/10</span>
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-background/40">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Aftertaste</p>
                        <div className="flex items-end gap-1">
                          <span className="text-xl font-bold text-primary">{assessment.aftertasteIntensity}</span>
                          <span className="text-xs text-muted-foreground mb-1">/10</span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            ) : (
              <GlassCard className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <p className="text-muted-foreground mb-6">No descriptive assessments yet</p>
                <Button
                  onClick={() => setLocation(`/cupping/${sessionId}/descriptive`)}
                  variant="outline"
                  className="border-primary/20 text-primary hover:bg-primary/5"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Sample
                </Button>
              </GlassCard>
            )}
          </TabsContent>

          {/* Affective Tab */}
          <TabsContent value="affective" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold tracking-tight">Affective Assessments</h2>
              <Button
                onClick={() => setLocation(`/cupping/${sessionId}/affective`)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Sample
              </Button>
            </div>

            {isLoadingAffective ? (
              <div className="grid grid-cols-1 gap-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-32 rounded-xl bg-muted/20 animate-pulse" />
                ))}
              </div>
            ) : affectiveAssessments && affectiveAssessments.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {affectiveAssessments.map((assessment) => {
                  const score = parseFloat(assessment.finalScore || "0");
                  const scoreColor =
                    score >= 85
                      ? "text-green-600 dark:text-green-400"
                      : score >= 80
                        ? "text-primary"
                        : score >= 70
                          ? "text-orange-600 dark:text-orange-400"
                          : "text-red-600 dark:text-red-400";

                  return (
                    <GlassCard key={assessment.id} hoverEffect className="border-l-4 border-l-secondary">
                      <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-6">
                        <div>
                          <h3 className="text-lg font-bold flex items-center gap-2">
                            Sample {assessment.sampleNumber}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {new Date(assessment.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 bg-background/50 px-4 py-2 rounded-xl border border-border/50">
                          <Award className={`w-5 h-5 ${scoreColor}`} />
                          <span className="text-sm font-medium text-muted-foreground">Final Score:</span>
                          <span className={`text-2xl font-bold ${scoreColor}`}>{score.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="p-3 rounded-lg bg-background/40">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Fragrance</p>
                          <div className="flex items-end gap-1">
                            <span className="text-xl font-bold text-foreground">{assessment.fragranceScore}</span>
                            <span className="text-xs text-muted-foreground mb-1">/9</span>
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-background/40">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Aroma</p>
                          <div className="flex items-end gap-1">
                            <span className="text-xl font-bold text-foreground">{assessment.aromaScore}</span>
                            <span className="text-xs text-muted-foreground mb-1">/9</span>
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-background/40">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Flavor</p>
                          <div className="flex items-end gap-1">
                            <span className="text-xl font-bold text-foreground">{assessment.flavorScore}</span>
                            <span className="text-xs text-muted-foreground mb-1">/9</span>
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-background/40">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Overall</p>
                          <div className="flex items-end gap-1">
                            <span className="text-xl font-bold text-foreground">{assessment.overallScore}</span>
                            <span className="text-xs text-muted-foreground mb-1">/9</span>
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            ) : (
              <GlassCard className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <p className="text-muted-foreground mb-6">No affective assessments yet</p>
                <Button
                  onClick={() => setLocation(`/cupping/${sessionId}/affective`)}
                  variant="outline"
                  className="border-primary/20 text-primary hover:bg-primary/5"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Sample
                </Button>
              </GlassCard>
            )}
          </TabsContent>

          {/* Comparison Tab */}
          <TabsContent value="compare" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold tracking-tight">Sample Comparison</h2>
              <Button
                onClick={() => setLocation(`/cupping/${sessionId}/compare`)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
              >
                Open Comparison Tool
              </Button>
            </div>
            <GlassCard className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-6 text-blue-600">
                <BarChart2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-2">Visualize Your Data</h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Use our advanced comparison tool to analyze multiple samples side-by-side with radar charts and score breakdowns.
              </p>
              <Button
                onClick={() => setLocation(`/cupping/${sessionId}/compare`)}
                variant="outline"
                className="border-primary/20 text-primary hover:bg-primary/5"
              >
                Launch Tool
              </Button>
            </GlassCard>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
