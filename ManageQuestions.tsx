"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { addQuestion, deleteQuestion } from "@/actions/question";
import { QuestionSchema } from "@/lib/validations";
import { Loader2, Plus, Trash2, GripVertical, Settings, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type QuestionFormValues = z.infer<typeof QuestionSchema>;

export default function ManageQuestions({ survey }: { survey: any }) {
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, handleSubmit, watch, control, reset, setValue, formState: { errors } } = useForm<any>({
    resolver: zodResolver(QuestionSchema),
    defaultValues: {
      surveyId: survey.id,
      text: "",
      type: "TEXT",
      required: true,
      options: [],
    }
  });

  const questionType = watch("type");

  const onSubmit = async (data: QuestionFormValues) => {
    setIsSubmitting(true);
    const formattedData = {
      ...data,
      options: data.type === "MULTIPLE_CHOICE" && typeof data.options === 'string' 
        ? data.options.split(",").map(s => s.trim()).filter(Boolean)
        : data.type === "RATING" ? { max: 5 } // Default rating settings
        : null
    };

    const res = await addQuestion(formattedData);
    if (res.success) {
      reset({ surveyId: survey.id, text: "", type: "TEXT", required: true, options: [] });
      setIsAdding(false);
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (qtId: string) => {
    if (confirm("Delete this question?")) {
      await deleteQuestion(qtId, survey.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Existing Questions List */}
      <div className="space-y-4">
        <h2 className="text-xl font-serif text-white flex items-center gap-2">
          Questions 
          <span className="bg-indigo/20 text-indigo text-xs py-0.5 px-2 rounded-full">{survey.questions?.length || 0}</span>
        </h2>
        
        {survey.questions?.length === 0 ? (
          <div className="text-center py-12 bg-white/5 border border-white/10 rounded-3xl border-dashed">
            <p className="text-white/50 text-sm">No questions added yet. Create your first question below.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {survey.questions?.map((q: any, i: number) => (
              <div key={q.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-4 group hover:bg-white/10 transition-colors">
                <div className="mt-1 cursor-grab opacity-30 group-hover:opacity-100 transition-opacity text-white">
                  <GripVertical className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-white font-medium">
                        <span className="text-white/40 mr-2">{i + 1}.</span>
                        {q.text}
                        {q.required && <span className="text-red-400 ml-1">*</span>}
                      </p>
                      <p className="text-xs text-indigo mt-1 uppercase font-semibold tracking-wider">{q.type.replace("_", " ")}</p>
                    </div>
                    <button 
                      onClick={() => handleDelete(q.id)}
                      className="text-white/30 hover:text-red-400 p-2 rounded-lg hover:bg-white/5 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {q.type === "MULTIPLE_CHOICE" && q.options && (
                    <div className="mt-4 space-y-2">
                      {q.options.map((opt: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-3 text-sm text-white/70 bg-black/20 px-3 py-2 rounded-lg border border-white/5 w-max">
                          <div className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0" />
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}
                  {q.type === "RATING" && (
                    <div className="mt-4 flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div key={star} className="w-8 h-8 rounded-lg bg-black/20 border border-white/5 flex items-center justify-center text-white/30">
                          {star}
                        </div>
                      ))}
                    </div>
                  )}
                  {q.type === "TEXT" && (
                    <div className="mt-4 h-12 w-full max-w-md border-b border-white/10 border-dashed" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add New Question Section */}
      {!isAdding ? (
        <button 
          onClick={() => setIsAdding(true)}
          className="w-full py-4 bg-indigo/10 hover:bg-indigo/20 border border-indigo/20 rounded-2xl text-indigo flex items-center justify-center gap-2 transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          Add Question
        </button>
      ) : (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo" />
          <h3 className="text-lg font-medium text-white mb-6">New Question</h3>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <input type="hidden" {...register("surveyId")} />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-medium text-white/80">Question Text</label>
                <input
                  {...register("text")}
                  autoFocus
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo/50 focus:border-indigo/50 transition-all font-sans"
                  placeholder="e.g. How satisfied are you with our service?"
                />
                {errors.text && <p className="text-red-400 text-xs">{errors.text.message as string}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Question Type</label>
                <select
                  {...register("type")}
                  className="w-full bg-[#1c1c21] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo/50 focus:border-indigo/50 transition-all font-sans appearance-none"
                >
                  <option value="TEXT">Short/Long Text</option>
                  <option value="MULTIPLE_CHOICE">Multiple Choice</option>
                  <option value="RATING">Rating (1-5)</option>
                </select>
              </div>
            </div>

            <AnimatePresence>
              {questionType === "MULTIPLE_CHOICE" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <label className="text-sm font-medium text-white/80">Options (Comma separated)</label>
                  <input
                    {...register("options")}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-indigo/50 focus:border-indigo/50 transition-all font-sans"
                    placeholder="e.g. Strongly Agree, Agree, Neutral, Disagree, Strongly Disagree"
                  />
                  <p className="text-xs text-white/40">Separate each option with a comma.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-3 py-2 border-t border-white/10">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input type="checkbox" {...register("required")} className="sr-only peer" />
                  <div className="w-5 h-5 rounded border border-white/30 peer-checked:bg-indigo peer-checked:border-indigo transition-all group-hover:border-indigo" />
                  <Check className="w-3 h-3 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
                </div>
                <span className="text-sm text-white/80 group-hover:text-white transition-colors">Required Question</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-indigo hover:bg-indigo/90 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo/25 flex items-center min-w-[120px] justify-center disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Question"}
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </div>
  );
}
