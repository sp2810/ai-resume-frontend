const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
console.log("Backend URL:", API_BASE_URL);

export const analyzeResume = async (resumeText) => {
  const response = await fetch(
    `${API_BASE_URL}/api/analyze-resume`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resumeText,
      }),
    }
  );
if (!response.ok) {
    throw new Error("Resume analysis failed");
  }

  const data = await response.text();

  return data;
};