import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import Icon from "../components/Icons";
import Loader from "../components/Loader";
import Notice from "../components/Notice";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 5;

function parseQuestions(payload) {
  const result = payload?.data ?? payload;
  const questions = Array.isArray(result)
    ? result
    : result?.questions ?? result?.content ?? result?.items ?? result?.topic?.questions ?? [];
  return {
    questions,
    totalPages: result?.totalPages ?? result?.page?.totalPages ?? null,
    totalElements: result?.totalElements ?? result?.page?.totalElements ?? null,
  };
}

export default function QuestionsPage() {
  const { topicId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(null);
  const [totalElements, setTotalElements] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadQuestions = useCallback(async (pageIndex, signal) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/api/v1/topic/${encodeURIComponent(topicId)}`, {
        params: { page: pageIndex, size: PAGE_SIZE },
        signal,
      });
      const result = parseQuestions(data);
      setQuestions(result.questions);
      setTotalPages(result.totalPages);
      setTotalElements(result.totalElements);
    } catch (requestError) {
      if (requestError.code !== "ERR_CANCELED") {
        setError(requestError.response?.data?.message || "We couldn't load the questions. Please try again.");
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [topicId]);

  useEffect(() => {
    const controller = new AbortController();
    loadQuestions(page, controller.signal);
    return () => controller.abort();
  }, [loadQuestions, page]);

  const visibleQuestions = totalPages == null
    ? questions.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
    : questions;
  const effectiveTotalPages = totalPages ?? Math.max(1, Math.ceil(questions.length / PAGE_SIZE));

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/dashboard" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand">
        <span className="rotate-180"><Icon name="arrow" size={15} /></span> All topics
      </Link>
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand"><Icon name="question" size={17} /> PRACTICE SET</div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Interview questions</h1>
          <p className="mt-2 text-muted">{totalElements != null ? `${totalElements} questions to help you practice.` : "Review questions and strengthen your answers."}</p>
        </div>
        <Link className="button-primary self-start sm:self-auto" to={`/topics/${topicId}/questions/new`}>
          <Icon name="plus" size={17} /> Add question
        </Link>
      </div>
      {loading && <Loader label="Loading questions..." />}
      {!loading && error && <Notice>{error}</Notice>}
      {!loading && !error && visibleQuestions.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-brand"><Icon name="question" size={22} /></span>
          <h2 className="font-bold text-ink">Nothing to practice yet</h2>
          <p className="mt-2 text-sm text-muted">Add your first question to start building a practice set.</p>
          <Link className="button-primary mt-5" to={`/topics/${topicId}/questions/new`}><Icon name="plus" size={16} /> Create a question</Link>
        </div>
      )}
      {!loading && !error && visibleQuestions.length > 0 && (
        <>
          <div className="space-y-4">
            {visibleQuestions.map((item, index) => (
              <article key={item.id ?? item.questionId ?? index} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-7">
                <div className="mb-4 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 text-xs font-bold text-brand">{page * PAGE_SIZE + index + 1}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">Question</span>
                </div>
                <h2 className="text-lg font-bold leading-7 text-ink">{item.question ?? item.questionText ?? item.title ?? "Question"}</h2>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-emerald-700"><Icon name="check" size={15} /> Suggested answer</p>
                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">{item.answer ?? item.answerText ?? "No answer has been added yet."}</p>
                </div>
              </article>
            ))}
          </div>
          {(effectiveTotalPages > 1 || page > 0) && (
            <Pagination page={page} totalPages={effectiveTotalPages} onPageChange={setPage} />
          )}
        </>
      )}
    </div>
  );
}
