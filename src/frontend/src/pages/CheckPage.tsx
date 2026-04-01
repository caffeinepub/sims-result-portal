import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronRight, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";

interface Props {
  onSubmit: () => void;
}

export default function CheckPage({ onSubmit }: Props) {
  const [appNumber, setAppNumber] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!appNumber.trim()) {
      setError("Please enter your application number.");
      return;
    }
    setError("");
    onSubmit();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div
        className="py-12 px-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.12 24) 0%, oklch(0.35 0.15 24) 50%, oklch(0.42 0.16 24) 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span>Admissions</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/90">Result Portal</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            MBA Admissions 2026-28
          </h1>
          <p className="text-white/80 text-lg">
            Result Portal — Check Your Admission Status
          </p>
        </div>
      </div>

      <main className="flex-1 py-14 px-4">
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Card className="shadow-card border border-border">
              <CardHeader className="pb-2">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                  style={{ background: "oklch(0.94 0.03 24)" }}
                >
                  <Search
                    className="w-5 h-5"
                    style={{ color: "oklch(0.35 0.15 24)" }}
                  />
                </div>
                <CardTitle className="text-2xl font-bold text-foreground">
                  Check Your Result
                </CardTitle>
                <p className="text-muted-foreground text-sm mt-1">
                  Enter your application number to view your admission result
                  for batch <strong>2026-28</strong>.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label
                      htmlFor="appNumber"
                      className="font-semibold text-sm text-foreground"
                    >
                      Application Number
                    </Label>
                    <Input
                      id="appNumber"
                      type="text"
                      placeholder="Enter your application number"
                      value={appNumber}
                      onChange={(e) => {
                        setAppNumber(e.target.value);
                        setError("");
                      }}
                      className="h-11"
                      data-ocid="check.input"
                    />
                    {error && (
                      <p
                        className="text-sm text-destructive"
                        data-ocid="check.error_state"
                      >
                        {error}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-11 text-base font-semibold text-white"
                    style={{
                      background:
                        "linear-gradient(90deg, oklch(0.28 0.13 24), oklch(0.38 0.16 24))",
                    }}
                    data-ocid="check.submit_button"
                  >
                    Check Result
                  </Button>
                </form>

                <div
                  className="mt-6 p-4 rounded-lg text-sm"
                  style={{ background: "oklch(0.97 0.008 24)" }}
                >
                  <p
                    className="font-semibold"
                    style={{ color: "oklch(0.35 0.14 24)" }}
                  >
                    Important Notice
                  </p>
                  <p className="text-muted-foreground mt-1">
                    Results are available for MBA Programme (2026-28) applicants
                    only. For queries, contact the admissions office at
                    admissions@sims.edu.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
