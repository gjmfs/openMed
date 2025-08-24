// server/src/tools/findDiseasesBySymptomsTool.ts
import { z, Genkit } from "genkit";
// Import your Mongoose Model directly
import DiseaseAndSymptoms from "../model/DiseaseAndSymptoms";

// Helper function to normalize symptom strings (e.g., "skin_rash" -> "skin rash")
const normalizeSymptom = (symptom: string): string => {
  return symptom.toLowerCase().replace(/_/g, " ").trim();
};

export const findDiseasesBySymptomsTool = (ai: Genkit) =>
  ai.defineTool(
    {
      name: "findDiseasesBySymptoms",
      description:
        "Finds potential diseases based on a list of reported symptoms. Provide specific and detailed symptoms for best results. Returns a list of potential diseases and matched symptoms.",
      inputSchema: z.object({
        symptoms: z
          .array(z.string())
          .describe(
            "A list of symptoms reported by the user, e.g., ['fever', 'cough', 'sore throat']. Provide as many specific symptoms as possible."
          ),
      }),
      outputSchema: z
        .array(
          z.object({
            diseaseName: z
              .string()
              .describe("The name of the potential disease."),
            matchedSymptomsCount: z
              .number()
              .describe(
                "The count of symptoms from the user's input that matched this disease."
              ),
            totalSymptomsInDatabase: z
              .number()
              .describe(
                "The total number of known symptoms for this disease in the database."
              ),
          })
        )
        .describe(
          "A list of potential diseases ordered by relevance (most matched symptoms first). If no relevant diseases are found, the list will be empty."
        ),
    },
    async ({ symptoms }) => {
      const normalizedInputSymptoms = symptoms.map((s) => normalizeSymptom(s));

      try {
        const allDiseases: any[] = await DiseaseAndSymptoms.find().lean();

        const relevantDiseases = [];

        for (const diseaseDoc of allDiseases) {
          const diseaseSymptoms: string[] = [];

          for (let i = 1; i <= 16; i++) {
            const symptomKey = `Symptom_${i}`;

            if (
              diseaseDoc[symptomKey] &&
              typeof diseaseDoc[symptomKey] === "string" &&
              diseaseDoc[symptomKey].trim() !== ""
            ) {
              diseaseSymptoms.push(normalizeSymptom(diseaseDoc[symptomKey]));
            }
          }

          let matchedCount = 0;

          // Check how many of the input symptoms match any of the disease's symptoms
          for (const inputSymptom of normalizedInputSymptoms) {
            // Check if any of the disease's normalized symptoms contain the input symptom
            if (diseaseSymptoms.some((ds) => ds.includes(inputSymptom))) {
              matchedCount++;
            }
          }

          if (matchedCount > 0) {
            relevantDiseases.push({
              diseaseName: diseaseDoc.Disease,
              matchedSymptomsCount: matchedCount,
              totalSymptomsInDatabase: diseaseSymptoms.length,
            });
          }
        }

        // Sort by the number of matched symptoms (most matches first)
        relevantDiseases.sort(
          (a, b) => b.matchedSymptomsCount - a.matchedSymptomsCount
        );

        // Limit the results to avoid overwhelming the LLM
        const topResults = relevantDiseases.slice(0, 5); // Return top 5 relevant diseases

        return topResults;
      } catch (error) {
        console.error("Error in findDiseasesBySymptomsTool:", error);
        throw new Error("Failed to process symptom-based disease lookup.");
      }
    }
  );
