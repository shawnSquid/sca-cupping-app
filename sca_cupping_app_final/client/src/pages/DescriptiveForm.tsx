import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { GlassCard } from "@/components/ui/GlassCard";
import { trpc } from "@/lib/trpc";
import { useRoute, useLocation } from "wouter";
import { Loader2, ChevronLeft, Save, Coffee, Wind, Droplets, Sparkles } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { FormSlider } from "@/components/ui/FormSlider";
import { FormCheckboxGroup } from "@/components/ui/FormCheckboxGroup";

const FLAVOR_OPTIONS = [
  "Fruit", "Berry", "Dried Fruit", "Citrus Fruit", "Floral", "Sour/Fermented", "Green/Vegetative", "Other"
];

const AFTERTASTE_OPTIONS = [
  "Fruit", "Berry", "Dried Fruit", "Citrus Fruit", "Sour/Fermented", "Green/Vegetative", "Other"
];

const MAIN_TASTES = ["Salty", "Bitter", "Sour", "Umami", "Sweet"];

const ACIDITY_TYPES = ["Dry (Herbal, Sharp)", "Sweet (Juicy, Fruity, Bright)"];

const MOUTHFEEL_OPTIONS = [
  "Rough (Gritty, Chalky, Sandy)",
  "Smooth (Velvety, Silky, Syrupy)",
  "Oily",
  "Dry",
  "Metallic",
];

const descriptiveSchema = z.object({
  sampleNumber: z.string().min(1, "Sample number is required"),
  fragranceIntensity: z.number().min(0).max(10),
  aromaIntensity: z.number().min(0).max(10),
  flavorIntensity: z.number().min(0).max(10),
  aftertasteIntensity: z.number().min(0).max(10),
  acidityIntensity: z.number().min(0).max(10),
  sweetnessIntensity: z.number().min(0).max(10),
  mouthfeelIntensity: z.number().min(0).max(10),
  flavorDescriptors: z.array(z.string()).max(5, "Select up to 5 descriptors"),
  aftertasteDescriptors: z.array(z.string()).max(5, "Select up to 5 descriptors"),
  mainTastes: z.array(z.string()).max(2, "Select up to 2 main tastes"),
  acidityType: z.string().optional(),
  mouthfeelDescriptors: z.array(z.string()).max(2, "Select up to 2 descriptors"),
});

type DescriptiveFormData = z.infer<typeof descriptiveSchema>;

export default function DescriptiveForm() {
  const [match, params] = useRoute("/cupping/:sessionId/descriptive");
  const [, setLocation] = useLocation();
  const sessionId = params?.sessionId ? parseInt(params.sessionId) : null;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DescriptiveFormData>({
    resolver: zodResolver(descriptiveSchema),
    defaultValues: {
      sampleNumber: "",
      fragranceIntensity: 5,
      aromaIntensity: 5,
      flavorIntensity: 5,
      aftertasteIntensity: 5,
      acidityIntensity: 5,
      sweetnessIntensity: 5,
      mouthfeelIntensity: 5,
      flavorDescriptors: [],
      aftertasteDescriptors: [],
      mainTastes: [],
      acidityType: "",
      mouthfeelDescriptors: [],
    },
  });

  const createMutation = trpc.cupping.createDescriptiveAssessment.useMutation({
    onSuccess: () => {
      toast.success("Descriptive assessment saved successfully!");
      setLocation(`/cupping/${sessionId}`);
    },
    onError: (error) => {
      toast.error(`Failed to save assessment: ${error.message}`);
    },
  });

  const onSubmit = (data: DescriptiveFormData) => {
    if (!sessionId) return;

    createMutation.mutate({
      sessionId,
      ...data,
      flavorDescriptors: data.flavorDescriptors.join(","),
      aftertasteDescriptors: data.aftertasteDescriptors.join(","),
      mainTastes: data.mainTastes.join(","),
      acidityType: data.acidityType || "",
      mouthfeelDescriptors: data.mouthfeelDescriptors.join(","),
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
            <h1 className="text-3xl font-bold text-foreground tracking-tight">Descriptive Assessment</h1>
            <p className="text-muted-foreground">Evaluate sensory attributes of the coffee sample</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl mx-auto space-y-8 animate-fade-in-up delay-100">
          {/* Sample Number */}
          <GlassCard className="border-l-4 border-l-primary">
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

          {/* Fragrance & Aroma */}
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/20 text-orange-600">
                <Wind className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Fragrance & Aroma</h3>
            </div>

            <div className="space-y-8">
              <FormSlider control={control} name="fragranceIntensity" label="Fragrance Intensity" />
              <FormSlider control={control} name="aromaIntensity" label="Aroma Intensity" />

              <div>
                <Label className="mb-4 block text-base font-medium">Flavor Descriptors (Max 5)</Label>
                <FormCheckboxGroup
                  control={control}
                  name="flavorDescriptors"
                  options={FLAVOR_OPTIONS}
                  maxSelections={5}
                  className="grid grid-cols-2 md:grid-cols-4 gap-3"
                />
                {errors.flavorDescriptors && (
                  <p className="text-sm text-destructive mt-2">{errors.flavorDescriptors.message}</p>
                )}
              </div>
            </div>
          </GlassCard>

          {/* Flavor & Aftertaste */}
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-600">
                <Droplets className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Flavor & Aftertaste</h3>
            </div>

            <div className="space-y-8">
              <FormSlider control={control} name="flavorIntensity" label="Flavor Intensity" />
              <FormSlider control={control} name="aftertasteIntensity" label="Aftertaste Intensity" />

              <div>
                <Label className="mb-4 block text-base font-medium">Aftertaste Descriptors (Max 5)</Label>
                <FormCheckboxGroup
                  control={control}
                  name="aftertasteDescriptors"
                  options={AFTERTASTE_OPTIONS}
                  maxSelections={5}
                  className="grid grid-cols-2 md:grid-cols-4 gap-3"
                />
              </div>

              <div>
                <Label className="mb-4 block text-base font-medium">Main Tastes (Max 2)</Label>
                <FormCheckboxGroup
                  control={control}
                  name="mainTastes"
                  options={MAIN_TASTES}
                  maxSelections={2}
                  className="grid grid-cols-2 md:grid-cols-5 gap-3"
                />
              </div>
            </div>
          </GlassCard>

          {/* Acidity & Sweetness */}
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Acidity & Sweetness</h3>
            </div>

            <div className="space-y-8">
              <FormSlider control={control} name="acidityIntensity" label="Acidity Intensity" />

              <div>
                <Label className="mb-4 block text-base font-medium">Acidity Type</Label>
                <Controller
                  name="acidityType"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup value={field.value} onValueChange={field.onChange}>
                      {ACIDITY_TYPES.map((type) => (
                        <div key={type} className="flex items-center space-x-2 p-2 rounded-lg hover:bg-background/50 transition-colors">
                          <RadioGroupItem value={type} id={`acidity-${type}`} />
                          <label htmlFor={`acidity-${type}`} className="text-sm cursor-pointer flex-1">
                            {type}
                          </label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}
                />
              </div>

              <FormSlider control={control} name="sweetnessIntensity" label="Sweetness Intensity" />
            </div>
          </GlassCard>

          {/* Mouthfeel */}
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20 text-purple-600">
                <Droplets className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Mouthfeel</h3>
            </div>

            <div className="space-y-8">
              <FormSlider control={control} name="mouthfeelIntensity" label="Mouthfeel Intensity" />

              <div>
                <Label className="mb-4 block text-base font-medium">Mouthfeel Descriptors (Max 2)</Label>
                <FormCheckboxGroup
                  control={control}
                  name="mouthfeelDescriptors"
                  options={MOUTHFEEL_OPTIONS}
                  maxSelections={2}
                  className="space-y-2"
                />
              </div>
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
