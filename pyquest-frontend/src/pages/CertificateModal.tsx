import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import { Award, CheckCircle, Download, X, Lock } from "lucide-react";
import { api } from "../services/api";
import { soundManager } from "../services/audio";

interface CertificateModalProps {
  studentName: string;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  studentName,
  onClose,
}) => {
  const [certStatus, setCertStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const data = await api.getCertificateStatus();
      setCertStatus(data);
    } catch {
      // offline fallback
      setCertStatus({
        Beginner: { eligible: true, issued: true, issued_date: "October 11, 2026", verification_hash: "PQ-BEG-78A92F" },
        Intermediate: { eligible: false, issued: false },
        Advanced: { eligible: false, issued: false },
        GrandMaster: { eligible: false, issued: false },
      });
    } finally {
      setLoading(false);
    }
  };

  const generatePdfCertificate = (stage: string, hash: string, dateStr: string) => {
    soundManager.playFanfare();
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    // Dark elegant border
    doc.setDrawColor(79, 70, 229); // Indigo
    doc.setLineWidth(3);
    doc.rect(10, 10, 277, 190);

    doc.setDrawColor(245, 158, 11); // Gold inner frame
    doc.setLineWidth(1);
    doc.rect(14, 14, 269, 182);

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.setTextColor(30, 41, 59);
    doc.text("CERTIFICATE OF EXCELLENCE", 148, 45, { align: "center" });

    doc.setFontSize(14);
    doc.setTextColor(99, 102, 241);
    doc.text("PYQUEST PYTHON ACADEMY", 148, 56, { align: "center" });

    // Body
    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    doc.setTextColor(71, 85, 105);
    doc.text("This is proudly awarded to", 148, 76, { align: "center" });

    // Student Name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(26);
    doc.setTextColor(30, 41, 59);
    doc.text(studentName, 148, 92, { align: "center" });

    // Achievement text
    doc.setFont("helvetica", "normal");
    doc.setFontSize(13);
    doc.setTextColor(71, 85, 105);
    doc.text(
      `for outstanding mastery of Python fundamentals and successfully completing the`,
      148,
      108,
      { align: "center" }
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(217, 119, 6); // Amber
    doc.text(`${stage.toUpperCase()} PYTHON QUEST`, 148, 122, { align: "center" });

    // Date & Verification hash
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text(`Date of Issue: ${dateStr || "October 11, 2026"}`, 30, 165);
    doc.text(`Verification ID: ${hash || "PQ-OFFICIAL-PASS"}`, 30, 172);

    // Signature lines
    doc.setDrawColor(148, 163, 184);
    doc.line(190, 162, 250, 162);
    doc.text("PyQuest Lead Instructor", 220, 168, { align: "center" });

    doc.save(`PyQuest_${stage}_Certificate_${studentName.replace(/\s+/g, "_")}.pdf`);
  };

  const handleClaim = async (stage: string) => {
    soundManager.playClick();
    try {
      const res = await api.claimCertificate(stage);
      generatePdfCertificate(stage, res.verification_hash, res.issued_date);
      fetchStatus();
    } catch (err: any) {
      alert(err.message || "Could not claim certificate yet.");
    }
  };

  const stages = [
    { name: "Beginner", icon: "🧙‍♂️", desc: "Covers Levels 1–5: Hello Python, Variables, Math, Logic & Loops." },
    { name: "Intermediate", icon: "🕵️", desc: "Covers Levels 6–10: Strings, Lists, Dictionaries, Functions, Debugging." },
    { name: "Advanced", icon: "🚀", desc: "Covers Levels 11–14: Modules, OOP, Algorithms & Game Development." },
    { name: "GrandMaster", icon: "👑", desc: "Final Boss: All 15 levels, Capstone Game & Graduation Exam." },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl relative space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
              PyQuest Official Certificates
            </h2>
            <p className="text-xs text-slate-400">
              Earn printable certificates upon completing each major stage of your Python journey!
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {stages.map((st) => {
            const status = certStatus?.[st.name] || {};
            const isEligible = status.eligible;
            const isIssued = status.issued;

            return (
              <div
                key={st.name}
                className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                  isEligible || isIssued
                    ? "bg-amber-50/50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800"
                    : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 opacity-60"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-3xl">{st.icon}</span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                      <span>{st.name} Certificate</span>
                      {isIssued && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{st.desc}</p>
                  </div>
                </div>

                <div>
                  {isIssued ? (
                    <button
                      onClick={() =>
                        generatePdfCertificate(
                          st.name,
                          status.verification_hash,
                          status.issued_date
                        )
                      }
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Print PDF</span>
                    </button>
                  ) : isEligible ? (
                    <button
                      onClick={() => handleClaim(st.name)}
                      className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer shadow-sm"
                    >
                      Claim Now!
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 text-xs text-slate-400 font-semibold">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Locked</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
