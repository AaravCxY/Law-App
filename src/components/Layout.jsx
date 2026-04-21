import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Disclaimer } from "./Disclaimer";
export function Layout({ children }) {
    return (<div className="relative min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      {/* Ambient aurora background blobs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-gradient-primary opacity-30 blur-3xl animate-float" />
        <div className="absolute top-1/3 -right-32 h-[26rem] w-[26rem] rounded-full bg-gradient-accent opacity-25 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute -bottom-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-gradient-sunset opacity-20 blur-3xl animate-float" style={{ animationDelay: "3s" }} />
      </div>
      <Navbar />
      <main className="flex-1 animate-fade-in">{children}</main>
      <Disclaimer />
      <Footer />
    </div>);
}
