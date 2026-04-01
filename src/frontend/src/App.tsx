import { useState } from "react";
import CheckPage from "./pages/CheckPage";
import ResultPage from "./pages/ResultPage";

export type Page = "check" | "result";

export default function App() {
  const [page, setPage] = useState<Page>("check");

  if (page === "result") {
    return <ResultPage onBack={() => setPage("check")} />;
  }
  return <CheckPage onSubmit={() => setPage("result")} />;
}
