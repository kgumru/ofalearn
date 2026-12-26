import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router";
import { findLesson, findSubject } from "@/content/grade-3";
import { PublicLayout } from "@/layouts/PublicLayout";
import { StudentLayout } from "@/layouts/StudentLayout";
import { AdventurePage } from "@/pages/AdventurePage";
import { ClassroomPage, SubjectPage } from "@/pages/ClassroomPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { DesignPage } from "@/pages/DesignPage";
import { GamePage, GamesPage } from "@/pages/GamesPage";
import { HomePage } from "@/pages/HomePage";
import { LessonPage } from "@/pages/LessonPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { ProgressPage } from "@/pages/ProgressPage";
import { QuestionsPage } from "@/pages/QuestionsPage";
import { TutorPage } from "@/pages/TutorPage";
import { SECTIONS } from "@/utils/navigation";

function titleOf(pathname: string) {
  const [, first, second, third] = pathname.split("/");
  if (first === "profil") return "Profilim";
  return findLesson(third ?? "")?.lesson.title ?? findSubject(second)?.name ?? SECTIONS.find((s) => s.to === `/${first}`)?.label;
}

function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const title = titleOf(pathname);
    document.title = title ? `${title} | Ofa Learns` : "Ofa Learns";
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ToPractice() {
  const { subject, lesson } = useParams();
  return <Navigate to={`/sinif/${subject}/${lesson}/mesq`} replace />;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <PageMeta />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="dizayn" element={<DesignPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route element={<StudentLayout />}>
            <Route path="ev" element={<DashboardPage />} />
            <Route path="profil" element={<ProfilePage />} />
            <Route path="sinif" element={<ClassroomPage />} />
            {/* Təbiət became part of Həyat bilgisi */}
            <Route path="sinif/tebiet/*" element={<Navigate to="/sinif/heyat" replace />} />
            <Route path="sinif/:subject" element={<SubjectPage />} />
            <Route path="sinif/:subject/:lesson" element={<LessonPage />} />
            <Route path="sinif/:subject/:lesson/mesq" element={<QuestionsPage />} />
            {/* Exercises and test became one Məşq */}
            <Route path="sinif/:subject/:lesson/tapsiriq" element={<ToPractice />} />
            <Route path="sinif/:subject/:lesson/test" element={<ToPractice />} />
            <Route path="ofi" element={<TutorPage />} />
            <Route path="oyunlar" element={<GamesPage />} />
            <Route path="oyunlar/:game" element={<GamePage />} />
            <Route path="macera" element={<AdventurePage />} />
            <Route path="neticeler" element={<ProgressPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
