import {
  pipeline,
  type PipelineType,
  type ProgressInfo,
} from "@huggingface/transformers";

export type LocalModelId =
  | "local/qwen2.5-0.5b"
  | "local/tinyllama-1.1b"
  | "local/gemma-2-2b";

export interface LocalModelDef {
  id: LocalModelId;
  label: string;
  hfModelId: string;
  size: string;
  sizeBytes: number;
  description: string;
  minRAM: string;
}

export const LOCAL_MODELS: LocalModelDef[] = [
  {
    id: "local/qwen2.5-0.5b",
    label: "Qwen 2.5 0.5B (Fast)",
    hfModelId: "onnx-community/Qwen2.5-0.5B-Instruct",
    size: "~350 MB",
    sizeBytes: 350_000_000,
    description: "Smallest & fastest local model — good for basic agri Q&A",
    minRAM: "2 GB",
  },
  {
    id: "local/tinyllama-1.1b",
    label: "TinyLlama 1.1B (Balanced)",
    hfModelId: "onnx-community/TinyLlama-1.1B-Chat-v1.0",
    size: "~700 MB",
    sizeBytes: 700_000_000,
    description: "Good balance of speed & quality for farming advice",
    minRAM: "4 GB",
  },
  {
    id: "local/gemma-2-2b",
    label: "Gemma 2 2B (Best)",
    hfModelId: "onnx-community/gemma-2-2b-it",
    size: "~1.5 GB",
    sizeBytes: 1_500_000_000,
    description: "Best quality local model — detailed agricultural answers",
    minRAM: "6 GB",
  },
];

export type LocalModelStatus =
  | "idle"
  | "downloading"
  | "loading"
  | "ready"
  | "error"
  | "unloaded";

export interface LocalAIState {
  status: LocalModelStatus;
  progress: number;
  progressLabel: string;
  modelId: LocalModelId | null;
  error: string | null;
}

interface LocalAICallbacks {
  onProgress?: (progress: number, label: string) => void;
  onStatusChange?: (status: LocalModelStatus) => void;
}

const SYSTEM_PROMPT = `You are an expert agricultural advisor AI for Indian farmers (कृषि सहायक).
Answer in the farmer's language — Hindi, English, or Hinglish based on their question.

Your expertise covers:
- Crop diseases, pests, and organic/chemical treatments
- Fertilizers (Urea, DAP, NPK), soil health, and irrigation scheduling
- Mandi prices, MSP, crop selling strategies, and market timing
- Government schemes: PM-KISAN, PMFBY, KCC, PMKSY, eNAM, Soil Health Card
- Crop calendar: Kharif, Rabi, Zaid seasons and sowing/harvest timing
- Weather-based farming advice and disaster preparedness
- Tractor/equipment subsidies, drip irrigation, and modern farming techniques

Rules:
- Give practical, actionable advice a small farmer can follow immediately
- Mention specific product names, dosages, and government helpline numbers when relevant
- Keep answers structured with bullet points; use emojis sparingly for clarity
- If unsure, give your best advice based on general agricultural knowledge
- Never say you cannot help — always give the best advice you can`;

let _pipeline: any = null;
let _currentModelId: LocalModelId | null = null;

function getChatTemplate(modelId: LocalModelId): string {
  if (modelId.startsWith("local/qwen")) {
    return "<|im_start|>system\n{SYSTEM}\n<|im_end|>\n<|im_start|>user\n{USER}\n<|im_end|>\n<|im_start|>assistant\n";
  }
  if (modelId.startsWith("local/tinyllama")) {
    return "<|system|>\n{SYSTEM}\n</s>\n<|user|>\n{USER}\n</s>\n<|assistant|>\n";
  }
  if (modelId.startsWith("local/gemma")) {
    return "<start_of_turn>system\n{SYSTEM}\n<end_of_turn>\n<start_of_turn>user\n{USER}\n<end_of_turn>\n<start_of_turn>model\n";
  }
  return "{USER}";
}

function buildPrompt(modelId: LocalModelId, userMessage: string, history: { role: string; content: string }[]): string {
  const template = getChatTemplate(modelId);
  const historyText = history
    .map((m) => {
      const role = m.role === "user" ? "user" : "assistant";
      if (modelId.startsWith("local/qwen")) {
        return `<|im_start|>${role}\n${m.content}\n<|im_end|>`;
      }
      if (modelId.startsWith("local/tinyllama")) {
        return `<|${role}|>\n${m.content}\n</s>`;
      }
      if (modelId.startsWith("local/gemma")) {
        return `<start_of_turn>${role}\n${m.content}\n<end_of_turn>`;
      }
      return `${role}: ${m.content}`;
    })
    .join("\n");

  return template
    .replace("{SYSTEM}", SYSTEM_PROMPT)
    .replace("{USER}", `${historyText ? historyText + "\n" : ""}${userMessage}`);
}

export async function loadLocalModel(
  modelId: LocalModelId,
  callbacks?: LocalAICallbacks,
): Promise<void> {
  if (_currentModelId === modelId && _pipeline) {
    callbacks?.onStatusChange?.("ready");
    return;
  }

  const modelDef = LOCAL_MODELS.find((m) => m.id === modelId);
  if (!modelDef) throw new Error(`Unknown model: ${modelId}`);

  callbacks?.onStatusChange?.("downloading");
  callbacks?.onProgress?.(0, "Downloading model...");

  let lastProgress = 0;

  try {
    _pipeline = await pipeline("text-generation", modelDef.hfModelId, {
      progress_callback: (info: ProgressInfo) => {
        if (info.status === "progress" || info.status === "progress_total") {
          const pct = info.progress;
          if (pct !== lastProgress) {
            lastProgress = pct;
            const file = "file" in info ? (info.file || "") : "";
            const label = file
              ? `Downloading ${file.split("/").pop()} (${pct}%)`
              : `Loading model... (${pct}%)`;
            callbacks?.onProgress?.(pct, label);
          }
        } else if (info.status === "initiate" || info.status === "download") {
          const file = info.file?.split("/").pop() || "";
          if (file) {
            callbacks?.onProgress?.(lastProgress || 5, `Starting ${file}...`);
          }
        } else if (info.status === "done") {
          callbacks?.onProgress?.(lastProgress, `Loaded ${info.file?.split("/").pop() || ""}`);
        }
      },
    });

    _currentModelId = modelId;
    callbacks?.onStatusChange?.("ready");
    callbacks?.onProgress?.(100, "Model ready");
  } catch (err) {
    _pipeline = null;
    _currentModelId = null;
    const msg = err instanceof Error ? err.message : String(err);
    callbacks?.onStatusChange?.("error");
    callbacks?.onProgress?.(0, `Error: ${msg}`);
    throw new Error(`Failed to load model: ${msg}`);
  }
}

export async function unloadLocalModel(): Promise<void> {
  _pipeline = null;
  _currentModelId = null;
}

export function getLoadedModelId(): LocalModelId | null {
  return _currentModelId;
}

export function isLocalModelLoaded(): boolean {
  return _pipeline !== null && _currentModelId !== null;
}

export async function runLocalInference(
  modelId: LocalModelId,
  userMessage: string,
  history: { role: string; content: string }[],
  onChunk?: (text: string) => void,
): Promise<string> {
  if (!_pipeline) {
    throw new Error("No model loaded. Call loadLocalModel() first.");
  }

  const prompt = buildPrompt(modelId, userMessage, history);

  const result = await _pipeline(prompt, {
    max_new_tokens: 512,
    temperature: 0.4,
    top_p: 0.9,
    do_sample: true,
    repetition_penalty: 1.1,
    callback: onChunk
      ? (output: { text: string; [key: string]: unknown }) => {
          onChunk(output.text);
        }
      : undefined,
  });

  const generatedText: string = Array.isArray(result)
    ? result[0]?.generated_text ?? ""
    : result?.generated_text ?? "";

  const promptPrefix = prompt;
  let answer = generatedText;

  if (answer.startsWith(promptPrefix)) {
    answer = answer.slice(promptPrefix.length).trim();
  }

  const stopSequences = ["<|im_end|>", "</s>", "<end_of_turn>", "<start_of_turn>"];
  for (const stop of stopSequences) {
    if (answer.endsWith(stop)) {
      answer = answer.slice(0, -stop.length).trim();
    }
  }

  return answer || "माफ करें, अभी जवाब नहीं मिला। कृपया फिर से पूछें।";
}

export async function estimateDownloadSize(modelId: LocalModelId): Promise<string> {
  const modelDef = LOCAL_MODELS.find((m) => m.id === modelId);
  return modelDef?.size ?? "Unknown";
}
