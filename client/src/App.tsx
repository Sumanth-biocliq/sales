import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Overview from "./pages/Overview";
import Clients from "./pages/Clients";
import CreateClient from "./pages/CreateClient";
import EditClient from "./pages/EditClient";
import ClientDetail from "./pages/ClientDetail";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";

function Router() {
  return (
    <Switch>
      <Route path={"/overview"} component={Overview} />
      <Route path={"/clients"} component={Clients} />
      <Route path={"/clients/new"} component={CreateClient} />
      <Route path={"/clients/:id/edit"} component={EditClient} />
      <Route path={"/clients/:id"} component={ClientDetail} />
      <Route path={"/alerts"} component={Alerts} />
      <Route path={"/settings"} component={Settings} />
      <Route path={"/"} component={() => <Overview />} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
