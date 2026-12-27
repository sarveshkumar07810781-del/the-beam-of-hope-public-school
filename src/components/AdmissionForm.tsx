import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLASS_OPTIONS,
  SCHOOL_INFO,
  STREAM_OPTIONS,
} from '../data/schoolData';

interface InquiryRecord {
  refId: string;
  studentName: string;
  fatherName: string;
  studentClass: string;
  stream?: string;
  mobile: string;
  submittedAt: string;
}

interface AdmissionFormProps {
  defaultClass?: string;
  idPrefix: string;
  onSuccess?: () => void;
}

const STORAGE_KEY = 'beam_of_hope_inquiries';

export function AdmissionForm({
  defaultClass = 'Class 1',
  idPrefix,
  onSuccess,
}: AdmissionFormProps) {
  const [studentName, setStudentName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [studentClass, setStudentClass] = useState(defaultClass);
  const [stream, setStream] = useState<string>(STREAM_OPTIONS[0]);
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);

  useEffect(() => {
    setStudentClass(defaultClass);
  }, [defaultClass]);

  const isSeniorSecondary = studentClass === 'Class 11' || studentClass === 'Class 12';

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanStudent = studentName.trim();
    const cleanFather = fatherName.trim();
    const digitsOnly = mobile.replace(/\D/g, '');

    if (cleanStudent.length < 2) {
      setError('Please enter the student’s full name.');
      return;
    }
    if (cleanFather.length < 2) {
      setError('Please enter the father’s or guardian’s full name.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const formattedMobile = digitsOnly.slice(-10);
    const randomCode = String(Math.floor(1000 + Math.random() * 9000));
    const record: InquiryRecord = {
      refId: `BOH-2026-${randomCode}`,
      studentName: cleanStudent,
      fatherName: cleanFather,
      studentClass,
      stream: isSeniorSecondary ? stream : undefined,
      mobile: formattedMobile,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: InquiryRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }

    setError('');
    setSubmitted(record);
    onSuccess?.();
  }

  function handleReset() {
    setStudentName('');
    setFatherName('');
    setStudentClass(defaultClass);
    setStream(STREAM_OPTIONS[0]);
    setMobile('');
    setError('');
    setSubmitted(null);
  }

  if (submitted) {
    const waText = [
      `Admission Inquiry (${submitted.refId})`,
      `School: ${SCHOOL_INFO.name}`,
      `Student Name: ${submitted.studentName}`,
      `Father's Name: ${submitted.fatherName}`,
      `Class Applying For: ${submitted.studentClass}${submitted.stream ? ` (${submitted.stream})` : ''}`,
      `Mobile: +91 ${submitted.mobile}`,
      `Session: ${SCHOOL_INFO.session}`,
    ].join('\n');

    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 text-center sm:p-7">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#0F2557]">Inquiry Received</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, <strong className="font-semibold text-slate-900">{submitted.fatherName}</strong>.
          We have recorded the admission inquiry for{' '}
          <strong className="font-semibold text-slate-900">{submitted.studentName}</strong> (
          {submitted.studentClass}
          {submitted.stream ? ` · ${submitted.stream}` : ''}).
        </p>
        <p className="mt-3 text-xs font-medium text-slate-500">
          Reference ID:{' '}
          <span className="font-mono font-semibold text-[#0F2557] tabular-nums">
            {submitted.refId}
          </span>
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            Send Details on WhatsApp
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2557] transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            New Inquiry
          </button>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          You may also call our admission desk at{' '}
          <a
            href={`tel:+${SCHOOL_INFO.primaryPhoneRaw}`}
            className="font-semibold text-[#0F2557] underline decoration-[#F59E0B] underline-offset-2"
          >
            {SCHOOL_INFO.primaryPhone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor={`${idPrefix}-student`}
          className="mb-1.5 block text-sm font-semibold text-[#0F2557]"
        >
          Student Name <span className="text-red-600">*</span>
        </label>
        <input
          id={`${idPrefix}-student`}
          type="text"
          required
          value={studentName}
          onChange={(e) => {
            setStudentName(e.target.value);
            if (error) setError('');
          }}
          placeholder="Enter student’s full name"
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0F2557] focus:outline-2 focus:outline-[#0F2557]/20"
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-father`}
          className="mb-1.5 block text-sm font-semibold text-[#0F2557]"
        >
          Father’s Name <span className="text-red-600">*</span>
        </label>
        <input
          id={`${idPrefix}-father`}
          type="text"
          required
          value={fatherName}
          onChange={(e) => {
            setFatherName(e.target.value);
            if (error) setError('');
          }}
          placeholder="Enter father’s / guardian’s name"
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0F2557] focus:outline-2 focus:outline-[#0F2557]/20"
        />
      </div>

      <div className={`grid gap-4 ${isSeniorSecondary ? 'sm:grid-cols-2' : ''}`}>
        <div>
          <label
            htmlFor={`${idPrefix}-class`}
            className="mb-1.5 block text-sm font-semibold text-[#0F2557]"
          >
            Class Applying For <span className="text-red-600">*</span>
          </label>
          <select
            id={`${idPrefix}-class`}
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-[#0F2557] focus:outline-2 focus:outline-[#0F2557]/20"
          >
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        {isSeniorSecondary && (
          <div>
            <label
              htmlFor={`${idPrefix}-stream`}
              className="mb-1.5 block text-sm font-semibold text-[#0F2557]"
            >
              Preferred Stream <span className="text-red-600">*</span>
            </label>
            <select
              id={`${idPrefix}-stream`}
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-[#0F2557] focus:outline-2 focus:outline-[#0F2557]/20"
            >
              {STREAM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-mobile`}
          className="mb-1.5 block text-sm font-semibold text-[#0F2557]"
        >
          Mobile Number <span className="text-red-600">*</span>
        </label>
        <div className="flex rounded-lg border border-slate-300 bg-white focus-within:border-[#0F2557] focus-within:outline-2 focus-within:outline-[#0F2557]/20">
          <span className="inline-flex items-center border-r border-slate-200 px-3 text-sm font-medium text-slate-500 tabular-nums">
            +91
          </span>
          <input
            id={`${idPrefix}-mobile`}
            type="tel"
            inputMode="numeric"
            required
            maxLength={12}
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value.replace(/[^\d\s]/g, ''));
              if (error) setError('');
            }}
            placeholder="90502 20786"
            className="w-full rounded-r-lg px-3.5 py-2.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0F2557] shadow-sm transition-colors duration-150 hover:bg-[#d97706] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2557] sm:text-[15px]"
      >
        Submit Inquiry
      </button>

      <p className="text-center text-xs text-slate-500">
        Direct phone &amp; WhatsApp support: {SCHOOL_INFO.primaryPhone}
      </p>
    </form>
  );
}
