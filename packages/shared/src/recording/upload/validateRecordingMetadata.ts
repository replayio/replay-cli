import { RecordingData } from "@replayio/protocol";
import { sanitizeMetadata } from "../metadata/sanitizeMetadata";
import { LocalRecording, UnstructuredMetadata } from "../types";

export async function validateRecordingMetadata(recording: LocalRecording): Promise<{
  metadata: UnstructuredMetadata;
  recordingData: RecordingData;
}> {
  const {
    duration,
    id,
    metadata: { host, title, uri, ...rest },
  } = recording;

  const metadata = await sanitizeMetadata(rest);

  return {
    metadata,
    recordingData: {
      duration: duration ?? 0,
      id,
      url: uri ?? "",
      title: getRecordingTitle({ host, title }),
      // This info is only set for Gecko recordings
      // github.com/replayio/replay-cli/commit/6d9b8b95a3a55eb9a0aa0721199242cfaf319356#r140608348
      operations: {
        scriptDomains: [],
      },
      lastScreenData: "",
      lastScreenMimeType: "",
    },
  };
}

type RecordingTitleSources = {
  host: string | undefined;
  // Unvalidated JSON from the recording log
  title: unknown;
};

// A runtime/user-provided `title` wins over the `host` derived from `uri`/`argv`.
function getRecordingTitle({ host, title }: RecordingTitleSources): string {
  return typeof title === "string" && title !== "" ? title : host ?? "";
}
