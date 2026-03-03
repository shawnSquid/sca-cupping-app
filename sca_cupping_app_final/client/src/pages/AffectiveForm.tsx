import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/GlassCard";
import { trpc } from "@/lib/trpc";
import { useRoute, useLocation } from "wouter";
import { Loader2, ChevronLeft, Save, Coffee, Star, AlertTriangle } from "lucide-react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { FormSlider } from "@/components/ui/FormSlider";
import { FormCheckboxGroup } from "@/components/ui/FormCheckboxGroup";

const IMPRESSION_LABELS: Record<number, string> = {
  1: "Very Low",
  2: "Very Low",
  3: "Low",
  4: "Slightly Low",
  5: "Medium",
  6: "Slightly High",
  7: "High",
  8: "Very High",
  9: "Extremely High",
};

const DEFECT_TYPES = ["Mold", "Phenol", "Potato", "Ferment", "Other"];

const affectiveSchema = z.object({
  sampleNumber: z.string().min(1, "Sample number is required"),
  fragranceScore: z.number().min(0).max(10),
  aromaScore: z.number().min(0).max(10),
  flavorScore: z.number().min(0).max(10),
  aftertasteScore: z.number().min(0).max(10),
  acidityScore: z.number().min(0).max(10),
  sweetnessScore: z.number().min(0).max(10),
  mouthfeelScore: z.number().min(0).max(10),
  overallScore: z.number().min(0).max(10),
  nonUniformCups: z.number().min(0).max(5),
  defectiveCups: z.number().min(0).max(5),
  defectTypes: z.array(z.string()),
});

type AffectiveFormData = z.infer<typeof affectiveSchema>;

export default function AffectiveForm() {
  const [match, params] = useRoute("/cupping/:sessionId/affective");
  const [, setLocation] = useLocation();
  const sessionId = params?.sessionId ? parseInt(params.sessionId) : null;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AffectiveFormData>({
    resolver: zodResolver(affectiveSchema),
    defaultValues: {
      sampleNumber: "",
      fragranceScore: 6,
      aromaScore: 6,
      flavorScore: 6,
      aftertasteScore: 6,
      acidityScore: 6,
      sweetnessScore: 6,
      mouthfeelScore: 6,
      overallScore: 6,
      nonUniformCups: 0,
      defectiveCups: 0,
      defectTypes: [],
    },
  });

  const formData = useWatch({ control });

  const finalScore = (() => {
    const scores = [
      formData.fragranceScore || 0,
      formData.aromaScore || 0,
      formData.flavorScore || 0,
      formData.aftertasteScore || 0,
      formData.acidityScore || 0,
      formData.sweetnessScore || 0,
      formData.mouthfeelScore || 0,
      formData.overallScore || 0,
    ];
    const sum = scores.reduce((a, b) => a + b, 0);
    const calculated =
      0.65625 * sum +
      52.75 -
      2 * (formData.nonUniformCups || 0) -
      4 * (formData.defectiveCups || 0);
    return Math.round(calculated * 100) / 100;
  })();

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-500";
    if (score >= 80) return "text-emerald-500";
    if (score >= 75) return "text-yellow-500";
    return "text-red-500";
  };

  const createMutation = trpc.cupping.createAffectiveAssessment.useMutation({
    onSuccess: () => {
      toast.success("Affective assessment saved successfully!");
      setLocation(`/cupping/${sessionId}`);
    },
    onError: (error) => {
      toast.error(`Failed to save assessment: ${error.message}`);
    },
  });

  const onSubmit = (data: AffectiveFormData) => {
    if (!sessionId) return;

    createMutation.mutate({
      sessionId,
      ...data,
      defectTypes: data.defectTypes.join(","),
      finalScore: finalScore.toString(),
    });
  };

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

  const attributes = [
    { label: "Fragrance", key: "fragranceScore" as const },
    { label: "Aroma", key: "aromaScore" as const },
    { label: "Flavor", key: "flavorScore" as const },
    { label: "Aftertaste", key: "aftertasteScore" as const },
    { label: "Acidity", key: "acidityScore" as const },
    { label: "Sweetness", key: "sweetnessScore" as const },
    { label: "Mouthfeel", key: "mouthfeelScore" as const },
    { label: "Overall", key: "overallScore" as const },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl -z-10 pointer-events-none" />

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
            <h1 className="text-3xl font-bold text-foreground tracking-tight">Affective Assessment</h1>
            <p className="text-muted-foreground">Evaluate quality impression of attributes</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl mx-auto space-y-8 animate-fade-in-up delay-100">

          {/* Score Display - Sticky or Top */}
          <GlassCard className="border-2 border-primary/20 bg-primary/5 sticky top-4 z-10 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-muted-foreground">Total Score</h3>
                <p className="text-sm text-muted-foreground">SCA Standard Calculation</p>
              </div>
              <div className="text-right">
                <div className={`text-5xl font-black tracking-tighter ${getScoreColor(finalScore)}`}>
                  {finalScore.toFixed(2)}
                </div>
                <p className="text-sm font-medium">
                  {finalScore >= 85 ? "Outstanding" : finalScore >= 80 ? "Excellent" : finalScore >= 75 ? "Very Good" : "Average"}
                </p>
              </div>
            </div>
          </GlassCard>

          {/* Sample Number */}
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Coffee className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Sample Information</h3>
            </div>
            <div>
              <Label htmlFor="sampleNumber" className="text-base font-medium mb-2 block">Sample Number *</Label>
              <Controller
                name="sampleNumber"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="e.g., A1, B2, C3"
                    className="bg-background/50 border-border/50 focus:border-primary/50"
                  />
                )}
              />
              {errors.sampleNumber && (
                <p className="text-sm text-destructive mt-1">{errors.sampleNumber.message}</p>
              )}
            </div>
          </GlassCard>

          {/* Attributes Scoring */}
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600">
                <Star className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Attribute Scoring</h3>
            </div>

            <div className="space-y-8">
              {attributes.map(({ label, key }) => (
                <FormSlider
                  key={key}
                  control={control}
                  name={key}
                  label={label}
                  className="mb-4"
                />
              ))}
            </div>
          </GlassCard>

          {/* Defects */}
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-600">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Defects</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <Label htmlFor="nonUniformCups" className="mb-2 block">Non-Uniform Cups</Label>
                <Controller
                  name="nonUniformCups"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      type="number"
                      min={0}
                      max={5}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      className="bg-background/50"
                    />
                  )}
                />
                <p className="text-xs text-muted-foreground mt-1">-2 points per cup</p>
              </div>
              <div>
                <Label htmlFor="defectiveCups" className="mb-2 block">Defective Cups</Label>
                <Controller
                  name="defectiveCups"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      type="number"
                      min={0}
                      max={5}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      className="bg-background/50"
                    />
                  )}
                />
                <p className="text-xs text-muted-foreground mt-1">-4 points per cup</p>
              </div>
            </div>

            <div>
              <Label className="mb-3 block">Defect Types</Label>
              <FormCheckboxGroup
                control={control}
                name="defectTypes"
                options={DEFECT_TYPES}
                className="grid grid-cols-2 md:grid-cols-3 gap-3"
              />
            </div>
          </GlassCard>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              onClick={() => setLocation(`/cupping/${sessionId}`)}
              variant="outline"
              className="flex-1 h-12 text-base border-primary/20 text-primary hover:bg-primary/5"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || createMutation.isPending}
              className="flex-1 h-12 text-base bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
            >
              {(isSubmitting || createMutation.isPending) && (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              )}
              <Save className="w-5 h-5 mr-2" />
              Save Assessment
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
