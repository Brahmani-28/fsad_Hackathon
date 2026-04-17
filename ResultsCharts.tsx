"use client";

import { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

ChartJS.defaults.color = "rgba(255, 255, 255, 0.6)";

export default function ResultsCharts({ survey, responses }: { survey: any, responses: any[] }) {
  
  // Aggregate data for Multiple Choice questions
  const getAggregatedData = (question: any) => {
    const counts: Record<string, number> = {};
    
    // Initialize empty counts for all options if it's multiple choice
    if (question.type === "MULTIPLE_CHOICE" && question.options) {
      question.options.forEach((opt: string) => counts[opt] = 0);
    } else if (question.type === "RATING") {
      [1, 2, 3, 4, 5].forEach(star => counts[star.toString()] = 0);
    }

    responses.forEach(r => {
      const answer = r.answers[question.id];
      if (answer) {
        counts[answer] = (counts[answer] || 0) + 1;
      }
    });

    return counts;
  };

  return (
    <div className="space-y-8">
      {survey.questions.map((question: any) => {
        const counts = getAggregatedData(question);
        const labels = Object.keys(counts);
        const dataValues = Object.values(counts);

        return (
          <div key={question.id} className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-xl shadow-black/10">
            <h3 className="text-xl text-white font-medium mb-6 flex items-center gap-3">
              <span className="text-indigo bg-indigo/10 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                {question.type.replace('_', ' ')}
              </span>
              {question.text}
            </h3>

            {question.type === "TEXT" ? (
              <div className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {responses.filter(r => r.answers[question.id]).length === 0 ? (
                  <p className="text-white/40 italic">No responses yet.</p>
                ) : (
                  responses.map((r, i) => r.answers[question.id] && (
                    <div key={i} className="bg-black/20 p-4 rounded-xl border border-white/5 text-white/80">
                      {r.answers[question.id]}
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="h-64 w-full flex items-center justify-center">
                {dataValues.reduce((a, b) => a + b, 0) === 0 ? (
                  <p className="text-white/40 italic">No responses yet.</p>
                ) : question.type === "MULTIPLE_CHOICE" ? (
                  <Pie
                    data={{
                      labels,
                      datasets: [{
                        data: dataValues,
                        backgroundColor: [
                          'rgba(99, 102, 241, 0.8)',
                          'rgba(244, 63, 94, 0.8)',
                          'rgba(16, 185, 129, 0.8)',
                          'rgba(245, 158, 11, 0.8)',
                          'rgba(139, 92, 246, 0.8)',
                        ],
                        borderColor: 'rgba(0,0,0,0.1)',
                        borderWidth: 2,
                      }]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { position: 'right' } }
                    }}
                  />
                ) : (
                  <Bar
                    data={{
                      labels: labels.map(l => `${l} Star${l === '1' ? '' : 's'}`),
                      datasets: [{
                        label: 'Votes',
                        data: dataValues,
                        backgroundColor: 'rgba(99, 102, 241, 0.8)',
                        borderRadius: 6,
                      }]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: { ticks: { stepSize: 1, precision: 0 }, beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } },
                        x: { grid: { display: false } }
                      },
                      plugins: { legend: { display: false } }
                    }}
                  />
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
