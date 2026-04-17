"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { submitResponse } from "@/actions/response";
import { sendOtp } from "@/actions/otp";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, Smartphone, AlertCircle } from "lucide-react";

export default function PublicSurveyForm({ survey, existingResponse }: { survey: any, existingResponse?: any }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(!!existingResponse);
  const [error, setError] = useState("");
  const [num1] = useState(() => Math.floor(Math.random() * 10) + 1);
  const [num2] = useState(() => Math.floor(Math.random() * 10) + 1);
  const [captchaInput, setCaptchaInput] = useState("");
  
  // Storage State
  const [savedResponse, setSavedResponse] = useState<any>(existingResponse || null);
  
  // OTP State
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  const { register, handleSubmit, control, formState: { errors } } = useForm();

  // Check for previous response on mount
  useEffect(() => {
    if (!existingResponse) {
      const cached = localStorage.getItem(`survet_response_${survey.id}`);
      if (cached) {
        setSavedResponse(JSON.parse(cached));
        setIsSuccess(true);
      }
    }
  }, [survey.id, existingResponse]);

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    setError("");

    // Validate Required fields manually since Dynamic Forms with Zod is complex to type perfectly inline
    const missingRequired = survey.questions.filter((q: any) => q.required && !data[q.id]);
    
    if (missingRequired.length > 0) {
      setError("Please fill out all required fields marked with *.");
      setIsSubmitting(false);
      return;
    }

    if (!otpSent) {
      setError("Please verify your mobile number with an OTP first.");
      setIsSubmitting(false);
      return;
    }

    if (!otpInput || otpInput.length < 6) {
      setError("Please enter the 6-digit verification code sent to your phone.");
      setIsSubmitting(false);
      return;
    }

    if (parseInt(captchaInput) !== num1 + num2) {
      setError("Incorrect Captcha. Please verify you are human.");
      setIsSubmitting(false);
      return;
    }

    const payload = {
      surveyId: survey.id,
      participantInfo: { email: data.email, mobile: mobileNumber },
      otpCode: otpInput,
      answers: data,
    };

    const res = await submitResponse(payload);

    if (res.success) {
      const responsesToSave = res.existing ? res.answers : data;
      localStorage.setItem(`survet_response_${survey.id}`, JSON.stringify(responsesToSave));
      setSavedResponse(responsesToSave);
      setIsSuccess(true);
    } else {
      setError(res.error || "Failed to submit. Please try again.");
    }
    
    setIsSubmitting(false);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-8"
      >
        <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center backdrop-blur-md">
          <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-400">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-serif text-white mb-4">You've already responded!</h2>
          <p className="text-white/60 max-w-md mx-auto">Your response was successfully submitted and saved. Below is a read-only copy of the answers you provided.</p>
        </div>

        {savedResponse && survey.questions.map((q: any, i: number) => (
          <div key={q.id} className="bg-white/5 border border-emerald-500/20 rounded-3xl p-8 backdrop-blur-md opacity-70">
            <h3 className="text-xl font-medium text-white mb-4">
              <span className="text-emerald-400 mr-2">{i + 1}.</span>
              {q.text}
            </h3>
            <div className="p-4 bg-black/20 rounded-xl border border-white/5 text-white/80">
              {savedResponse[q.id] ? savedResponse[q.id] : <span className="text-white/30 italic">No answer provided</span>}
            </div>
          </div>
        ))}
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </motion.div>
      )}

      {/* Participant Info (Optional, but realistic for surveys) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-xl shadow-black/20"
      >
        <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-indigo" />
          Participant Verification (Email & OTP)
        </h3>
        <p className="text-white/40 text-sm mb-6">Required: Verify your contact details. Only one response is allowed per email or mobile number.</p>
        
        <div className="space-y-4">
          <input
            {...register("email", { required: true })}
            type="email"
            required
            className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo/50 transition-all text-lg"
            placeholder="your@email.com"
          />

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="tel"
              required
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              disabled={otpSent}
              className="flex-1 bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo/50 transition-all text-lg disabled:opacity-50"
              placeholder="+1 (555) 000-0000"
            />
            <button
              type="button"
              disabled={otpSent || mobileNumber.length < 5}
              onClick={async () => {
                const res = await sendOtp(mobileNumber);
                if (res?.error) {
                  setError(res.error);
                } else {
                  setOtpSent(true);
                  alert("A verification code has been sent to your mobile device.");
                }
              }}
              className="bg-indigo/20 text-indigo hover:bg-indigo hover:text-white border border-indigo/30 px-6 py-4 rounded-xl font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {otpSent ? "OTP Sent" : "Send OTP"}
            </button>
          </div>
        </div>

        {otpSent && (
          <div className="mt-4 animate-in fade-in slide-in-from-top-2">
            <input
              type="text"
              required
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              className="w-full bg-black/20 border border-emerald-500/30 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-lg text-center tracking-[0.5em] font-mono"
              placeholder="Enter 6-digit OTP (123456)"
              maxLength={6}
            />
          </div>
        )}
        
        <div className="mt-6 flex items-center gap-4">
          <label className="text-sm font-medium text-white/80 shrink-0">Security Check: {num1} + {num2} = ?</label>
          <input
            type="number"
            required
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            className="w-24 bg-black/20 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo/50 transition-all text-center placeholder:text-white/30"
            placeholder="Sum"
          />
        </div>
      </motion.div>

      {/* Survey Questions */}
      {survey.questions.map((q: any, i: number) => (
        <motion.div 
          key={q.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * (i + 2) }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-xl shadow-black/20"
        >
          <div className="mb-6">
            <h3 className="text-xl font-medium text-white leading-relaxed">
              <span className="text-indigo mr-3 font-serif">{i + 1}.</span>
              {q.text}
              {q.required && <span className="text-red-400 ml-2 text-2xl">*</span>}
            </h3>
          </div>

          <div className="mt-4">
            {q.type === "TEXT" && (
              <textarea
                {...register(q.id)}
                rows={3}
                placeholder="Type your answer here..."
                className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo/50 focus:border-indigo/50 transition-all resize-y text-lg"
              />
            )}

            {q.type === "MULTIPLE_CHOICE" && q.options && (
              <div className="space-y-3">
                {q.options.map((opt: string, idx: number) => (
                  <label key={idx} className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-black/10 hover:bg-black/30 cursor-pointer group transition-colors">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="radio" 
                        value={opt}
                        {...register(q.id)} 
                        className="peer sr-only"
                      />
                      <div className="w-5 h-5 rounded-full border border-white/30 peer-checked:border-[6px] peer-checked:border-indigo transition-all group-hover:border-indigo" />
                    </div>
                    <span className="text-white/80 group-hover:text-white text-lg transition-colors">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === "RATING" && (
              <Controller
                name={q.id}
                control={control}
                render={({ field }: { field: any }) => (
                  <div className="flex flex-wrap gap-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => field.onChange(star.toString())}
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-medium transition-all ${
                          field.value === star.toString() 
                            ? "bg-indigo text-white shadow-lg shadow-indigo/20 scale-110 border-indigo" 
                            : "bg-black/20 text-white/40 border-white/5 hover:bg-black/40 hover:text-white border"
                        }`}
                      >
                        {star}
                      </button>
                    ))}
                  </div>
                )}
              />
            )}
          </div>
        </motion.div>
      ))}

      <div className="pt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto bg-indigo hover:bg-indigo/90 text-white px-10 py-5 rounded-2xl text-lg font-medium transition-all shadow-xl shadow-indigo/25 flex items-center justify-center disabled:opacity-50 group hover:-translate-y-1 ml-auto"
        >
          {isSubmitting ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              Submit Results
              <svg className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
