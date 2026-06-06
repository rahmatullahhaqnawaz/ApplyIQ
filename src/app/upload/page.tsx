"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { StepLayout } from "@/components/layout/StepLayout";
import { CVUploadBox } from "@/components/onboarding/CVUploadBox";
import { getEmail } from "@/lib/profile-store";

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getEmail()) {
      router.replace("/onboarding");
    }
  }, [router]);

  async function handleUpload() {
    if (!file) {
      setError("Please select a PDF file to upload.");
      return;
    }

    setError("");
    setUploading(true);
    setUploadProgress(0);

    await new Promise<void>((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setUploadProgress(100);
          setUploadSuccess(true);
          setTimeout(resolve, 600);
        } else {
          setUploadProgress(Math.round(progress));
        }
      }, 200);
    });

    setUploading(false);
    router.push("/processing");
  }

  return (
    <StepLayout
      currentStep={2}
      title="Upload your CV"
      description="Drop your resume in PDF format. We'll extract your professional information automatically."
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <CVUploadBox
          file={file}
          onFileChange={setFile}
          disabled={uploading}
          uploadProgress={uploadProgress}
          error={error}
          success={uploadSuccess}
        />

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button type="button" variant="ghost" href="/onboarding" disabled={uploading}>
            Back
          </Button>
          <Button
            onClick={handleUpload}
            disabled={!file || uploading || uploadSuccess}
          >
            {uploading ? "Uploading…" : "Upload & continue"}
          </Button>
        </div>
      </div>
    </StepLayout>
  );
}
