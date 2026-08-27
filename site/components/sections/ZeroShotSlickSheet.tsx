"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText } from "lucide-react";
import Button from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/motion";

// Standalone Formspree form (created in the dashboard, not part of the
// project-managed forms in formspree.json), so it is posted to directly
// rather than through the @formspree/react project client.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xrpgzrrp";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type FormData = z.infer<typeof schema>;

type FormspreeErrorBody = {
  errors?: { field?: string; message: string }[];
  error?: string;
};

export default function ZeroShotSlickSheet() {
  const prefersReducedMotion = useReducedMotion();
  const animate = !prefersReducedMotion;
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    clearErrors,
    setError,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  async function onSubmit(data: FormData) {
    setSubmitError("");
    clearErrors();

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
        reset();
        return;
      }

      const body: FormspreeErrorBody = await response.json().catch(() => ({}));

      if (body.errors && body.errors.length > 0) {
        const emailError = body.errors.find((e) => e.field === "email");
        if (emailError) {
          setError("email", { type: "server", message: emailError.message });
        }
        const formError = body.errors.find((e) => !e.field);
        setSubmitError(
          formError?.message ??
            (emailError ? "" : body.errors.map((e) => e.message).join(" ")),
        );
        return;
      }

      setSubmitError(
        body.error ||
          "Form is unavailable right now. Please email sales@aretexlabs.com",
      );
    } catch {
      setSubmitError(
        "Form is unavailable right now. Please email sales@aretexlabs.com",
      );
    }
  }

  return (
    <section
      id="zeroshot-slick-sheet"
      className="relative w-full bg-gradient-to-br from-gray-950 via-teal-500/40 to-copper/45"
      aria-labelledby="zeroshot-slick-sheet-heading"
    >
      <div className="site-container py-16 md:py-20 lg:py-24">
        <motion.div
          initial={animate ? "hidden" : "visible"}
          whileInView="visible"
          viewport={viewportOptions}
          variants={animate ? staggerContainer : {}}
          className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start"
        >
          <motion.div variants={animate ? fadeUp : {}} className="max-w-2xl">
            <p className="text-xs font-mono text-teal-300 uppercase tracking-[0.3em] mb-4">
              ZeroShot
            </p>
            <h2
              id="zeroshot-slick-sheet-heading"
              className="flex items-center gap-3 text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight"
            >
              <FileText
                size={32}
                className="shrink-0 text-teal-300"
                aria-hidden="true"
              />
              Request the ZeroShot slick sheet.
            </h2>
            <p className="mt-6 text-base md:text-lg text-gray-200 leading-relaxed">
              Get the one-page overview of ZeroShot — capabilities, use cases, and
              program status. Drop your email and we will send it over.
            </p>
          </motion.div>

          <motion.div
            variants={animate ? fadeUp : {}}
            className="rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm p-6 md:p-8"
          >
            {submitted ? (
              <div className="flex flex-col gap-3">
                <p className="text-xs font-mono text-teal-300 uppercase tracking-[0.2em]">
                  Received
                </p>
                <p className="text-2xl font-bold text-white">
                  On its way. Check your inbox shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-mono uppercase tracking-[0.18em] text-teal-200 hover:text-teal-100 text-left"
                >
                  Submit another email
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5"
                noValidate
              >
                <FormInput
                  label="Work Email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  error={errors.email?.message}
                  {...register("email")}
                />
                {submitError && (
                  <p className="text-xs text-red-300">{submitError}</p>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={isSubmitting}
                  className="w-full"
                >
                  Send Me the Slick Sheet
                </Button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
