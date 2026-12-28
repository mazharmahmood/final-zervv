const API_URL =
  "https://script.google.com/macros/s/AKfycbw8olRQdaP9fsoxPW4oPyJH6ZVYBn1Et524Ce7JidJnHbTrOR6WfD5LHoDA_ezK4_nI/exec";

type FormPayload = Record<string, string>;

export async function submitForm(payload: FormPayload): Promise<void> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=UTF-8",
    },
    body: JSON.stringify(payload),
    redirect: "follow",
  });

  if (!response.ok) {
    throw new Error("Unable to submit the form.");
  }

  const result: unknown = await response.json();
  if (
    typeof result !== "object" ||
    result === null ||
    !("success" in result) ||
    result.success !== true
  ) {
    const message =
      typeof result === "object" &&
      result !== null &&
      "message" in result &&
      typeof result.message === "string"
        ? result.message
        : "Submission failed.";
    throw new Error(message);
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Unable to read the selected CV."));
      }
    };
    reader.onerror = () => {
      reject(reader.error || new Error("Unable to read the selected CV."));
    };
    reader.readAsDataURL(file);
  });
}
