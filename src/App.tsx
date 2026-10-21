import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Gallery from "./pages/Gallery.tsx";
import DesignDetail from "./pages/DesignDetail.tsx";
import Checkout from "./pages/Checkout.tsx";
import Admin from "./pages/Admin.tsx";
import NotFound from "./pages/NotFound.tsx";
import { AuthProvider, RequireAccount } from "@/components/AuthProvider";
import Login from "@/pages/Login";
import Password from "@/pages/Password";
import Account from "@/pages/Account";
import Orders from "@/pages/Orders";
import SubmitDesign from "@/pages/SubmitDesign";
import Policy from "@/pages/Policy";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/design/:id" element={<DesignDetail />} />
          <Route path="/checkout" element={<RequireAccount><Checkout /></RequireAccount>} />
          <Route path="/admin" element={<RequireAccount admin><Admin /></RequireAccount>} />
          <Route path="/login" element={<Login />} />
          <Route path="/auth/callback" element={<Login />} />
          <Route path="/forgot-password" element={<Password />} />
          <Route path="/reset-password" element={<Password reset />} />
          <Route path="/account" element={<RequireAccount><Account /></RequireAccount>} />
          <Route path="/orders" element={<RequireAccount><Orders /></RequireAccount>} />
          <Route path="/orders/:id" element={<RequireAccount><Orders /></RequireAccount>} />
          <Route path="/submit" element={<RequireAccount><SubmitDesign /></RequireAccount>} />
          <Route path="/policies/:type" element={<Policy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
