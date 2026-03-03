import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { useLocation } from "wouter";
import { Loader2, Plus, Trash2, Calendar, User, FileText, Search } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const sessionSchema = z.object({
  evaluatorName: z.string().min(1, "Evaluator name is required"),
  date: z.string().min(1, "Date is required"),
  purpose: z.string().optional(),
});

type SessionFormValues = z.infer<typeof sessionSchema>;

export default function CuppingSession() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<SessionFormValues>({
    resolver: zodResolver(sessionSchema),
    defaultValues: {
      evaluatorName: user?.name || "",
      date: new Date().toISOString().split("T")[0],
      purpose: "",
    },
  });

  const { data: sessions, isLoading, refetch } = trpc.cupping.listSessions.useQuery();

  const createMutation = trpc.cupping.createSession.useMutation({
    onSuccess: () => {
      refetch();
      setIsDialogOpen(false);
      reset({
        evaluatorName: user?.name || "",
        date: new Date().toISOString().split("T")[0],
        purpose: "",
      });
      toast.success("Session created successfully");
    },
    onError: (error) => {
      toast.error(`Failed to create session: ${error.message}`);
    }
  });

  const deleteMutation = trpc.cupping.deleteSession.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("Session deleted successfully");
    },
    onError: (error) => {
      toast.error(`Failed to delete session: ${error.message}`);
    }
  });

  const onSubmit = (data: SessionFormValues) => {
    createMutation.mutate(data);
  };

  const handleDeleteSession = (sessionId: number) => {
    deleteMutation.mutate({ sessionId });
  };

  const handleSessionClick = (sessionId: number) => {
    setLocation(`/cupping/${sessionId}`);
  };

  const filteredSessions = sessions?.filter(session =>
    session.evaluatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    session.purpose?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="container py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 animate-fade-in-up">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2 tracking-tight">Cupping Sessions</h1>
            <p className="text-muted-foreground">Manage and track your professional coffee assessments</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all rounded-full px-6">
                <Plus className="w-4 h-4 mr-2" />
                New Session
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] glass-panel border-white/20">
              <DialogHeader>
                <DialogTitle className="text-2xl">Create New Session</DialogTitle>
                <DialogDescription>
                  Start a new SCA compliant cupping evaluation.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="evaluatorName">Evaluator Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="evaluatorName"
                      className="pl-9 bg-background/50"
                      {...register("evaluatorName")}
                    />
                  </div>
                  {errors.evaluatorName && (
                    <p className="text-sm text-destructive">{errors.evaluatorName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="date"
                      type="date"
                      className="pl-9 bg-background/50"
                      {...register("date")}
                    />
                  </div>
                  {errors.date && (
                    <p className="text-sm text-destructive">{errors.date.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose (Optional)</Label>
                  <Textarea
                    id="purpose"
                    placeholder="e.g. Roast profile testing, Green grading..."
                    className="bg-background/50 resize-none"
                    rows={3}
                    {...register("purpose")}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {createMutation.isPending ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    "Create Session"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 animate-fade-in-up delay-100">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search sessions..."
              className="pl-10 bg-background/40 backdrop-blur-sm border-border/50 focus:bg-background/60 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[200px] rounded-xl bg-muted/20 animate-pulse" />
            ))}
          </div>
        ) : filteredSessions && filteredSessions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up delay-200">
            {filteredSessions.map((session) => (
              <GlassCard
                key={session.id}
                hoverEffect
                className="group relative flex flex-col justify-between h-full border-border/40"
              >
                <div onClick={() => handleSessionClick(session.id)} className="cursor-pointer flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                      {session.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {session.evaluatorName}
                  </h3>

                  {session.purpose ? (
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {session.purpose}
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground italic mb-4 opacity-50">
                      No purpose specified
                    </p>
                  )}
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-border/30">
                  <Button
                    onClick={() => handleSessionClick(session.id)}
                    variant="outline"
                    className="flex-1 border-primary/20 hover:bg-primary/5 hover:text-primary"
                  >
                    Open
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Session?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete the cupping session
                          and all associated data.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDeleteSession(session.id)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          {deleteMutation.isPending ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            "Delete"
                          )}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </GlassCard>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 animate-fade-in-up">
            <div className="w-20 h-20 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-muted-foreground/50" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No sessions found</h3>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
              {searchQuery ? "Try adjusting your search terms" : "Get started by creating your first cupping session"}
            </p>
            {!searchQuery && (
              <Button
                onClick={() => setIsDialogOpen(true)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Session
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
