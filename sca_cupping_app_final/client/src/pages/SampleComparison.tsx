import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { GlassCard } from "@/components/ui/GlassCard";
import { trpc } from "@/lib/trpc";
import { useRoute, useLocation } from "wouter";
import { Loader2, ChevronLeft, BarChart2 } from "lucide-react";
import { useState, useMemo } from "react";

export default function SampleComparison() {
  const [match, params] = useRoute("/cupping/:sessionId/compare");
  const [, setLocation] = useLocation();
  const sessionId = params?.sessionId ? parseInt(params.sessionId) : null;

  const [selectedDescriptive, setSelectedDescriptive] = useState<number[]>([]);
  const [selectedAffective, setSelectedAffective] = useState<number[]>([]);

  const { data: session } = trpc.cupping.getSession.useQuery(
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

  const toggleDescriptiveSelection = (id: number) => {
    setSelectedDescriptive((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAffectiveSelection = (id: number) => {
    setSelectedAffective((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedDescriptiveData = useMemo(() => {
    return descriptiveAssessments?.filter((a) => selectedDescriptive.includes(a.id)) || [];
  }, [descriptiveAssessments, selectedDescriptive]);

  const selectedAffectiveData = useMemo(() => {
    return affectiveAssessments?.filter((a) => selectedAffective.includes(a.id)) || [];
  }, [affectiveAssessments, selectedAffective]);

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

  if (isLoadingDescriptive || isLoadingAffective) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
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
            onClick={() => setLocation(`/cupping/${sessionId}`)}
            className="rounded-full hover:bg-background/50"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground tracking-tight">Sample Comparison</h1>
            <p className="text-muted-foreground">Compare assessments side-by-side</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up delay-100">
          {/* Selection Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Descriptive Selection */}
            <GlassCard>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20 text-blue-600">
                  <BarChart2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Descriptive</h3>
                  <p className="text-xs text-muted-foreground">Select samples to compare</p>
                </div>
              </div>

              <div className="space-y-2">
                {descriptiveAssessments && descriptiveAssessments.length > 0 ? (
                  descriptiveAssessments.map((assessment) => (
                    <div key={assessment.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-background/50 transition-colors">
                      <Checkbox
                        id={`desc-${assessment.id}`}
                        checked={selectedDescriptive.includes(assessment.id)}
                        onCheckedChange={() => toggleDescriptiveSelection(assessment.id)}
                      />
                      <label
                        htmlFor={`desc-${assessment.id}`}
                        className="text-sm cursor-pointer flex-1 font-medium"
                      >
                        Sample {assessment.sampleNumber}
                      </label>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground italic">No descriptive assessments found.</p>
                )}
              </div>
            </GlassCard>

            {/* Affective Selection */}
            <GlassCard>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20 text-purple-600">
                  <BarChart2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Affective</h3>
                  <p className="text-xs text-muted-foreground">Select samples to compare</p>
                </div>
              </div>

              <div className="space-y-2">
                {affectiveAssessments && affectiveAssessments.length > 0 ? (
                  affectiveAssessments.map((assessment) => (
                    <div key={assessment.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-background/50 transition-colors">
                      <Checkbox
                        id={`aff-${assessment.id}`}
                        checked={selectedAffective.includes(assessment.id)}
                        onCheckedChange={() => toggleAffectiveSelection(assessment.id)}
                      />
                      <label
                        htmlFor={`aff-${assessment.id}`}
                        className="text-sm cursor-pointer flex-1 font-medium"
                      >
                        Sample {assessment.sampleNumber}
                      </label>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground italic">No affective assessments found.</p>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Comparison Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Descriptive Comparison */}
            {selectedDescriptiveData.length > 0 && (
              <GlassCard>
                <h3 className="text-xl font-bold mb-6">Descriptive Comparison</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/50">
                        <th className="text-left py-3 px-2 font-semibold text-muted-foreground">Attribute</th>
                        {selectedDescriptiveData.map((assessment) => (
                          <th key={assessment.id} className="text-center py-3 px-2 font-bold text-foreground">
                            Sample {assessment.sampleNumber}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {[
                        { label: "Fragrance", key: "fragranceIntensity" },
                        { label: "Aroma", key: "aromaIntensity" },
                        { label: "Flavor", key: "flavorIntensity" },
                        { label: "Aftertaste", key: "aftertasteIntensity" },
                        { label: "Acidity", key: "acidityIntensity" },
                        { label: "Sweetness", key: "sweetnessIntensity" },
                        { label: "Mouthfeel", key: "mouthfeelIntensity" },
                      ].map((row) => (
                        <tr key={row.key} className="hover:bg-background/30 transition-colors">
                          <td className="py-3 px-2 font-medium">{row.label}</td>
                          {selectedDescriptiveData.map((assessment) => (
                            <td key={assessment.id} className="text-center py-3 px-2">
                              <div className="flex flex-col items-center gap-1">
                                <div className="w-24 h-1.5 bg-muted/30 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-primary"
                                    style={{ width: `${((assessment[row.key as keyof typeof assessment] as number ?? 0) / 10) * 100}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs font-bold text-primary">
                                  {assessment[row.key as keyof typeof assessment] ?? 0}
                                </span>
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            )}

            {/* Affective Comparison */}
            {selectedAffectiveData.length > 0 && (
              <GlassCard>
                <h3 className="text-xl font-bold mb-6">Affective Comparison</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border/50">
                        <th className="text-left py-3 px-2 font-semibold text-muted-foreground">Attribute</th>
                        {selectedAffectiveData.map((assessment) => (
                          <th key={assessment.id} className="text-center py-3 px-2 font-bold text-foreground">
                            Sample {assessment.sampleNumber}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {[
                        { label: "Fragrance", key: "fragranceScore" },
                        { label: "Aroma", key: "aromaScore" },
                        { label: "Flavor", key: "flavorScore" },
                        { label: "Aftertaste", key: "aftertasteScore" },
                        { label: "Acidity", key: "acidityScore" },
                        { label: "Sweetness", key: "sweetnessScore" },
                        { label: "Mouthfeel", key: "mouthfeelScore" },
                      ].map((row) => (
                        <tr key={row.key} className="hover:bg-background/30 transition-colors">
                          <td className="py-3 px-2 font-medium">{row.label}</td>
                          {selectedAffectiveData.map((assessment) => (
                            <td key={assessment.id} className="text-center py-3 px-2">
                              <div className="flex flex-col items-center gap-1">
                                <div className="w-24 h-1.5 bg-muted/30 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-primary"
                                    style={{ width: `${((assessment[row.key as keyof typeof assessment] as number ?? 0) / 9) * 100}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs font-bold text-primary">
                                  {assessment[row.key as keyof typeof assessment] ?? 0}
                                </span>
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                      <tr className="bg-primary/5 font-bold">
                        <td className="py-3 px-2 text-primary">Final Score</td>
                        {selectedAffectiveData.map((assessment) => {
                          const score = parseFloat(assessment.finalScore || "0");
                          const scoreColor =
                            score >= 85
                              ? "text-green-600 dark:text-green-400"
                              : score >= 80
                                ? "text-primary"
                                : score >= 75
                                  ? "text-orange-600 dark:text-orange-400"
                                  : "text-red-600 dark:text-red-400";
                          return (
                            <td key={assessment.id} className={`text-center py-3 px-2 text-lg ${scoreColor}`}>
                              {score.toFixed(2)}
                            </td>
                          );
                        })}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            )}

            {selectedDescriptiveData.length === 0 && selectedAffectiveData.length === 0 && (
              <GlassCard className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-4">
                  <BarChart2 className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No Samples Selected</h3>
                <p className="text-muted-foreground">
                  Select samples from the left panel to view a side-by-side comparison.
                </p>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
