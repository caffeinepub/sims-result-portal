import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronRight, Printer } from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Header from "../components/Header";

interface Props {
  onBack: () => void;
}

function getFormattedDate() {
  const date = new Date(2026, 3, 1);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ResultPage({ onBack }: Props) {
  const letterDate = getFormattedDate();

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
            <span className="text-white/90">Admission Result</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            MBA Admissions 2026-28
          </h1>
          <p className="text-white/80 text-lg">
            Admission Result — Official Communication
          </p>
        </div>
      </div>

      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div
              className="bg-white rounded-xl shadow-card border border-border overflow-hidden"
              data-ocid="result.card"
            >
              <div
                className="px-8 py-4"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.22 0.12 24), oklch(0.38 0.16 24))",
                }}
              >
                <div className="text-white font-bold text-lg tracking-wider">
                  SYMBIOSIS INSTITUTE OF MANAGEMENT STUDIES
                </div>
                <div className="text-white/75 text-xs mt-0.5">
                  A Constituent of Symbiosis International (Deemed University)
                </div>
              </div>

              <div className="px-8 py-8 font-serif">
                <div className="text-right text-sm text-gray-700 mb-6">
                  <span className="font-medium">Date:</span> {letterDate}
                </div>

                <div className="text-center mb-8 text-sm text-gray-800 leading-relaxed border-b border-gray-200 pb-6">
                  <div className="font-bold text-base">
                    SYMBIOSIS INSTITUTE OF MANAGEMENT STUDIES
                  </div>
                  <div className="text-gray-600">
                    (A Constituent of Symbiosis International (Deemed
                    University))
                  </div>
                  <div className="mt-1">
                    Gram: Lavale, Tal: Mulshi, Dist: Pune - 411 115.
                  </div>
                  <div>Tel: (020) 39116200 | Fax: (020) 39116201</div>
                  <div>
                    Website: <span className="underline">www.sims.edu</span>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <h2
                    className="text-xl font-bold tracking-widest uppercase"
                    style={{ color: "oklch(0.32 0.13 24)" }}
                  >
                    Rejection Letter
                  </h2>
                </div>

                <div className="mb-6 text-sm text-gray-800">
                  <div className="mb-1">To,</div>
                  <div className="font-bold text-base">ANSH ARYA</div>
                </div>

                <div className="mb-4 text-sm text-gray-800">
                  Dear <strong>ANSH ARYA</strong>,
                </div>

                <div className="space-y-4 text-sm text-gray-800 leading-relaxed">
                  <p>
                    Thank you for applying to the{" "}
                    <strong>MBA Programme (2026-28)</strong> at Symbiosis
                    Institute of Management Studies (SIMS), Pune.
                  </p>
                  <p>
                    After careful consideration of your application and
                    performance in the selection process, we regret to inform
                    you that we are unable to offer you admission to the{" "}
                    <strong>MBA Programme (2026-28)</strong> at SIMS.
                  </p>
                  <p>
                    We received applications from a large number of highly
                    qualified candidates this year, and the competition was
                    extremely intense. The selection process involved a thorough
                    evaluation of academic performance, work experience,
                    SNAP/NMAT scores, Group Exercise (GE), and Personal
                    Interaction (PI). Despite your efforts, we were unable to
                    accommodate your application in the current batch.
                  </p>
                  <p>
                    We appreciate the time and effort you invested in our
                    selection process and wish you the very best in your future
                    endeavors. We encourage you to explore other opportunities
                    that align with your strengths and aspirations.
                  </p>
                </div>

                <div className="mt-10 text-sm text-gray-800">
                  <div className="mb-1">Yours sincerely,</div>
                  <div className="mt-8">
                    <div className="font-bold">Admissions Committee</div>
                    <div>Symbiosis Institute of Management Studies</div>
                    <div>Pune - 411 115</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6 justify-between">
              <Button
                variant="outline"
                onClick={onBack}
                className="flex items-center gap-2"
                data-ocid="result.back_button"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
              <Button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-2 text-white"
                style={{ background: "oklch(0.35 0.14 24)" }}
                data-ocid="result.print_button"
              >
                <Printer className="w-4 h-4" />
                Print Letter
              </Button>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
