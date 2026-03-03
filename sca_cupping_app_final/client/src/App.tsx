import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CuppingSession from "./pages/CuppingSession";
import CuppingDetail from "./pages/CuppingDetail";
import DescriptiveForm from "./pages/DescriptiveForm";
import AffectiveForm from "./pages/AffectiveForm";
import SampleComparison from "./pages/SampleComparison";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cupping" component={CuppingSession} />
      <Route path="/cupping/:sessionId" component={CuppingDetail} />
      <Route path="/cupping/:sessionId/descriptive" component={DescriptiveForm} />
      <Route path="/cupping/:sessionId/affective" component={AffectiveForm} />
      <Route path="/cupping/:sessionId/compare" component={SampleComparison} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
