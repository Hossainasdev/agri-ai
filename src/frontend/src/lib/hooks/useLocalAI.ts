import { useCallback, useEffect, useRef, useState } from "react";
import {
  type LocalAIState,
  type LocalModelId,
  type LocalModelStatus,
  loadLocalModel,
  runLocalInference,
  unloadLocalModel,
  isLocalModelLoaded,
  getLoadedModelId,
} from "@/lib/api/local-ai";

export type { LocalModelId } from "@/lib/api/local-ai";

interface UseLocalAIReturn {
  state: LocalAIState;
  loadModel: (modelId: LocalModelId) => Promise<void>;
  unloadModel: () => Promise<void>;
  sendMessage: (
    modelId: LocalModelId,
    message: string,
    history: { role: string; content: string }[],
    onChunk?: (text: string) => void,
  ) => Promise<string>;
  isReady: boolean;
  isDownloading: boolean;
}

export function useLocalAI(): UseLocalAIReturn {
  const [state, setState] = useState<LocalAIState>({
    status: "idle",
    progress: 0,
    progressLabel: "",
    modelId: null,
    error: null,
  });

  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const loadedId = getLoadedModelId();
    if (loadedId && isLocalModelLoaded()) {
      setState((prev) => ({
        ...prev,
        status: "ready",
        modelId: loadedId,
        progress: 100,
        progressLabel: "Model ready",
      }));
    }

    return () => {
      // Don't unload on unmount — model stays cached in memory
    };
  }, []);

  const loadModel = useCallback(async (modelId: LocalModelId) => {
    setState({
      status: "downloading",
      progress: 0,
      progressLabel: "Starting download...",
      modelId,
      error: null,
    });

    try {
      await loadLocalModel(modelId, {
        onProgress: (progress, label) => {
          setState((prev) => ({
            ...prev,
            progress,
            progressLabel: label,
            status: progress >= 100 ? "loading" : "downloading",
          }));
        },
        onStatusChange: (status: LocalModelStatus) => {
          setState((prev) => ({
            ...prev,
            status,
            error: status === "error" ? prev.error : null,
          }));
        },
      });

      setState((prev) => ({
        ...prev,
        status: "ready",
        progress: 100,
        progressLabel: "Model ready",
        modelId,
      }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setState((prev) => ({
        ...prev,
        status: "error",
        error: msg,
        progressLabel: `Error: ${msg}`,
      }));
    }
  }, []);

  const unloadModel = useCallback(async () => {
    await unloadLocalModel();
    setState({
      status: "unloaded",
      progress: 0,
      progressLabel: "",
      modelId: null,
      error: null,
    });
  }, []);

  const sendMessage = useCallback(
    async (
      modelId: LocalModelId,
      message: string,
      history: { role: string; content: string }[],
      onChunk?: (text: string) => void,
    ): Promise<string> => {
      if (!isLocalModelLoaded()) {
        await loadModel(modelId);
      }
      return runLocalInference(modelId, message, history, onChunk);
    },
    [loadModel],
  );

  return {
    state,
    loadModel,
    unloadModel,
    sendMessage,
    isReady: state.status === "ready",
    isDownloading: state.status === "downloading" || state.status === "loading",
  };
}
