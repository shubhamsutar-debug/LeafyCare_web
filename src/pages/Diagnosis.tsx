import { useState } from "react";
import { Upload, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import PlantProgress from "@/components/PlantProgress";

const Diagnosis = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [showCureDetails, setShowCureDetails] = useState(false);

  const diseases = [
    { name: "Leaf Spot Disease", confidence: 87, severity: "moderate" },
    { name: "Powdery Mildew", confidence: 92, severity: "high" },
    { name: "Root Rot", confidence: 78, severity: "high" },
    { name: "Aphid Infestation", confidence: 85, severity: "low" },
    { name: "Nutrient Deficiency", confidence: 73, severity: "moderate" },
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedFile(event.target?.result as string);
        setResult(null);
        setShowCureDetails(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setShowCureDetails(false);

    // Simulate AI analysis
    setTimeout(() => {
      const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
      setResult(randomDisease);
      setIsAnalyzing(false);
    }, 2500);
  };

  const getCureInstructions = () => {
    const cures: Record<string, string[]> = {
      "Leaf Spot Disease": [
        "Remove affected leaves immediately to prevent spread",
        "Improve air circulation around the plant",
        "Apply copper-based fungicide every 7-10 days",
        "Water at soil level, avoid wetting leaves",
        "Ensure proper spacing between plants",
      ],
      "Powdery Mildew": [
        "Spray with neem oil or sulfur-based fungicide",
        "Increase sunlight exposure and air flow",
        "Remove heavily infected leaves",
        "Apply baking soda solution (1 tbsp per gallon of water)",
        "Avoid overhead watering, water in the morning",
      ],
      "Root Rot": [
        "Remove plant from soil and trim rotted roots",
        "Replant in fresh, well-draining soil",
        "Reduce watering frequency significantly",
        "Ensure pot has proper drainage holes",
        "Apply root hormone to encourage new growth",
      ],
      "Aphid Infestation": [
        "Spray plant with strong stream of water to dislodge aphids",
        "Apply insecticidal soap or neem oil",
        "Introduce beneficial insects like ladybugs",
        "Remove heavily infested leaves",
        "Keep plant healthy to resist future infestations",
      ],
      "Nutrient Deficiency": [
        "Apply balanced liquid fertilizer at half strength",
        "Check and adjust soil pH (most plants prefer 6.0-7.0)",
        "Add compost or organic matter to improve soil",
        "Ensure proper drainage to prevent nutrient lockout",
        "Consider specific supplements based on deficiency type",
      ],
    };

    return cures[result.name] || [];
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#1B5E20" }}>
              AI Plant Diagnosis
            </h1>
            <p style={{ color: "#4E6E5D" }}>
              Upload a photo of your plant and get instant disease detection
            </p>
          </div>

          <Card
            className="mb-8 animate-slide-up border-0"
            style={{
              borderRadius: "20px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
              background: "linear-gradient(145deg,#ffffff,#f4faf5)",
            }}
          >
            <CardHeader>
              <CardTitle>Upload Plant Image</CardTitle>
              <CardDescription>
                Take a clear photo of the affected area for best results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    {selectedFile ? (
                      <img
                        src={selectedFile}
                        alt="Selected plant"
                        className="max-h-64 mx-auto rounded-lg mb-4"
                      />
                    ) : (
                      <div className="py-12">
                        <Upload className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <p className="text-lg font-medium mb-2">Click to upload image</p>
                        <p className="text-sm text-muted-foreground">
                          Supports JPG, PNG up to 10MB
                        </p>
                      </div>
                    )}
                  </label>
                </div>

                {selectedFile && (
                  <Button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    variant="hero"
                    size="lg"
                    className="w-full"
                  >
                    {isAnalyzing ? (
                      <>
                        <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Analyze Plant
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {result && (
            <Card
              className="animate-fade-in border-0"
              style={{
                borderRadius: "20px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
                background: "linear-gradient(145deg,#ffffff,#f4faf5)",
              }}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">Diagnosis Result</CardTitle>
                    <CardDescription>AI-powered plant health analysis</CardDescription>
                  </div>
                  <div
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      result.severity === "high"
                        ? "bg-destructive/10 text-destructive"
                        : result.severity === "moderate"
                        ? "bg-yellow-500/10 text-yellow-700"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {result.severity} severity
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-semibold">{result.name}</h3>
                  </div>
                  <PlantProgress
                    value={result.confidence}
                    label="AI Confidence"
                    showValue={true}
                  />
                </div>

                <div className="bg-primary/5 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    Quick Care Instructions
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Based on our analysis, your plant shows signs of {result.name.toLowerCase()}.
                    This condition requires immediate attention to prevent further damage.
                    {result.severity === "high" &&
                      " Act quickly to save your plant!"}
                  </p>
                </div>

                {!showCureDetails ? (
                  <Button
                    onClick={() => setShowCureDetails(true)}
                    variant="default"
                    size="lg"
                    className="w-full"
                  >
                    How to Cure
                  </Button>
                ) : (
                  <div className="bg-background p-6 rounded-lg border border-border animate-fade-in">
                    <h4 className="font-semibold text-lg mb-4">Detailed Treatment Plan</h4>
                    <ol className="space-y-3">
                      {getCureInstructions().map((instruction, index) => (
                        <li key={index} className="flex gap-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          <span className="text-sm pt-0.5">{instruction}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Diagnosis;
