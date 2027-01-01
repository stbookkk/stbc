import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  BookOpen, MessageSquare, Sparkles, Calendar, MapPin,
  Users, Heart, Star, Plus, Search, HelpCircle,
  ChevronDown, ChevronUp, Send, Trash2, CheckCircle2,
  Bookmark, Quote, ArrowRight, X, Loader2, ExternalLink,
  Coffee, Feather, Layers, ShieldAlert
} from 'lucide-react';

// Supabase 연결 설정 (Vercel 환경변수 오류 방지를 위해 직접 명시)
const supabaseUrl = 'https://dlxyvgjvpahujjeypfrt.supabase.co';
const supabaseKey = 'sb_publishable_2u4XtCZHGMUqDJGI9cs0RQ_x6hYAqTi';
const supabase = createClient(supabaseUrl, supabaseKey);

// 2027-1학기 개편 활동 구성 (회의록·녹취록 반영)
const ACTIVITIES = [
  {
    id: 'regular',
    badge: '학기당 2회 · 지정 도서',
    title: '정기독서',
    schedule: '중간·기말 3주 전 금요일',
    place: '강의실 · 스터디룸',
    desc: '부원 투표로 정한 책을 함께 읽고 조별로 모여 이야기를 나눕니다. 딱딱한 공통 활동지 대신 1시간 동안 자유롭게 토론한 뒤, 조별 핵심 쟁점이나 그림일기를 정리해 공유합니다.'
  },
  {
    id: 'mini-regular',
    badge: '격주 월요일 · 테마 소모임',
    title: '미니 정기독서',
    schedule: '월요일 (우글우글과 격주)',
    place: '스터디룸 · 근처 카페',
    desc: '정기독서 2회만으로는 아쉬운 분들을 위해 새로 만든 소규모 토론입니다. 한 학기 동안 이어지는 공통 테마나 작가를 따라가며 4~5명 단위로 밀도 있게 대화합니다.'
  },
  {
    id: 'udokseo',
    badge: '주 2회 · 단편소설 병행',
    title: '우독서',
    schedule: '주 2회 (요일별 다른 책)',
    place: '학교 근처 카페',
    desc: '요일마다 서로 다른 단편소설을 선정해 읽고 감상을 나눕니다. 장편 도서의 부담을 줄이고, 편안한 카페 분위기에서 가볍고 꾸준하게 독서 습관을 이어갑니다.'
  },
  {
    id: 'uchaekso',
    badge: '주 1회 · 자유 도서',
    title: '우책소',
    schedule: '주 1회 진행',
    place: '학교 근처 카페',
    desc: '각자 읽고 있는 책을 가져와 인상 깊었던 구절이나 추천 이유를 소개합니다. 아직 다 읽지 못했거나 다음에 읽을 책을 추천받고 싶을 때도 편하게 들를 수 있습니다.'
  },
  {
    id: 'silent',
    badge: '주 1회 · 집중 독서',
    title: '사일런트 북클럽',
    schedule: '매주 금요일 (약 2시간)',
    place: '카페 · 독립서점 · 만화카페',
    desc: '혼자서는 자꾸 미루게 되는 독서를 위해 마련한 오직 책만 읽는 시간입니다. 평소엔 학교 근처 카페에서 모이고, 가끔은 독립서점이나 이색 공간으로 함께 나갑니다.'
  },
  {
    id: 'ugeul',
    badge: '격주 월요일 · 글쓰기 & 문집',
    title: '우글우글',
    schedule: '월요일 (미니정독과 격주)',
    place: '카페 · 온라인 병행',
    desc: '운영진이 준비한 질문지를 바탕으로 대화를 나누고, 각자의 시선으로 시나 짧은 글을 씁니다. 학기 동안 모인 글들은 한 권의 ST BOOK CLUB 문집으로 엮어냅니다.'
  },
  {
    id: 'deep',
    badge: '한 학기 · 심화 탐구',
    title: '심화 독서 프로젝트',
    schedule: '동박 후 모집 · 한 학기 진행',
    place: '팀별 자율 운영',
    desc: '벽돌책이나 특정 작가·문학권을 한 학기 동안 깊이 파고드는 팀 프로젝트입니다. 학기 말에는 참여 팀끼리 독서 PT 발표회를 열고 교내 북뿜뿜 대회와도 연계합니다.'
  },
  {
    id: 'social',
    badge: '친목 · 번개 · 행사',
    title: '너랑나랑 & 번개',
    schedule: '상시 · 평일 점심 / 주말',
    place: '교내외 자율',
    desc: '신입 부원 우선 배정으로 꾸려지는 소규모 친목 팀 너랑나랑(보드게임카페 등 콘텐츠 미션)부터 개강총회·개강파티, MT, 북카페 점심 번개, 주말 전시 나들이까지 함께합니다.'
  }
];

// 함께 읽은 책 아카이브
const ARCHIVE_BOOKS = [
  {
    id: 1,
    title: '싯다르타',
    author: '헤르만 헤세',
    genre: '소설/문학',
    term: '정기독서 선정작',
    summary: '스스로의 길을 찾아 떠나는 구도자의 여정을 따라가며 각자의 삶의 태도와 깨달음에 대해 깊이 이야기를 나눴습니다.'
  },
  {
    id: 2,
    title: '쇼코의 미소',
    author: '최은영',
    genre: '소설/문학',
    term: '단편소설 추천작',
    summary: '섬세한 인물들의 관계와 지나간 시간의 온도를 함께 짚어보며 각자 가장 오래 남은 단편을 공유했습니다.'
  },
  {
    id: 3,
    title: '우리가 빛의 속도로 갈 수 없다면',
    author: '김초엽',
    genre: 'SF/소설',
    term: '단편소설 추천작',
    summary: '따뜻한 시선의 SF 단편들을 통해 기술 너머의 소수자와 연결의 의미를 다정하게 이야기 나눴습니다.'
  },
  {
    id: 4,
    title: '코스모스',
    author: '칼 세이건',
    genre: '인문/과학',
    term: '심화 프로젝트 추천',
    summary: '우주의 역사와 인간의 호기심을 한 학기 호흡으로 천천히 완독하며 과학적 상상력을 넓히는 대표 벽돌책입니다.'
  }
];

// 자주 묻는 질문 (2027 개편 기준 반영)
const FAQS = [
  {
    q: '책을 많이 읽지 못했거나 글쓰기가 처음이어도 괜찮나요?',
    a: '물론입니다. 혼자서는 책 읽을 시간을 내기 어려워 들어오시는 분들을 위해 오직 2시간 동안 책만 읽는 사일런트 북클럽도 운영하고 있습니다. 부담 없이 참여해 주세요.'
  },
  {
    q: '독서 모임은 주로 어디서, 어떻게 진행되나요?',
    a: '쾌적한 대화와 집중을 위해 학교 근처 카페나 교내 그룹스터디실·강의실에서 주로 진행합니다. 제1학생회관 211호 동아리방은 휴식, 도서 대여 및 운영진 회의 공간으로 활용됩니다.'
  },
  {
    q: '시험 기간에도 활동을 진행하나요?',
    a: '중간·기말고사 기간에는 학업에 집중할 수 있도록 정기 독서 활동을 쉬어갑니다. 학기 초 임시 운영 후 집행부와 부원들의 시간표를 고려해 요일을 확정합니다.'
  },
  {
    q: '가입비와 환불 규정이 궁금합니다.',
    a: '가입비는 신규 20,000원, 기존 부원 15,000원이며 문집 제작, 다과·행사 지원 및 동아리방 운영에 투명하게 사용됩니다. 단순 변심이나 단기 가입 후 탈퇴 시 회비 환불은 불가합니다.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('전체');
  const [openFaq, setOpenFaq] = useState(0);

  const [isWriteOpen, setIsWriteOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [newReview, setNewReview] = useState({
    bookTitle: '', author: '', nickname: '', rating: 5, quote: '', content: '', password: ''
  });
  const [commentInputs, setCommentInputs] = useState({});
  const [expandedReviewId, setExpandedReviewId] = useState(null);

  // Supabase에서 STBC의 책장 기록 불러오기
  const fetchReviews = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('reviews')
      .select('*, comments(*)')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setReviews(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // 감상평 등록
  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newReview.bookTitle.trim() || !newReview.content.trim() || !newReview.nickname.trim()) return;

    setSubmitting(true);
    const { error } = await supabase.from('reviews').insert([{
      book_title: newReview.bookTitle.trim(),
      author: newReview.author.trim() || '작자 미상',
      nickname: newReview.nickname.trim(),
      rating: Number(newReview.rating),
      quote: newReview.quote.trim(),
      content: newReview.content.trim(),
      password: newReview.password.trim() || '1234',
      likes: 0
    }]);

    if (!error) {
      await fetchReviews();
      setNewReview({ bookTitle: '', author: '', nickname: '', rating: 5, quote: '', content: '', password: '' });
      setIsWriteOpen(false);
    } else {
      alert('등록 중 오류가 발생했습니다: ' + error.message);
    }
    setSubmitting(false);
  };

  // 공감 누르기
  const handleLike = async (review) => {
    const newLikes = (review.likes || 0) + 1;
    setReviews(reviews.map(r => r.id === review.id ? { ...r, likes: newLikes } : r));
    await supabase.from('reviews').update({ likes: newLikes }).eq('id', review.id);
  };

  // 글 삭제
  const handleDeleteReview = async (review) => {
    const inputPw = window.prompt('작성 시 입력한 비밀번호를 입력해주세요:');
    if (inputPw === null) return;
    if (inputPw === review.password || inputPw === 'stbc2027') {
      await supabase.from('reviews').delete().eq('id', review.id);
      setReviews(reviews.filter(r => r.id !== review.id));
    } else {
      alert('비밀번호가 일치하지 않습니다.');
    }
  };

  // 댓글 등록
  const handleAddComment = async (reviewId) => {
    const input = commentInputs[reviewId];
    if (!input || !input.text?.trim()) return;

    const { error } = await supabase.from('comments').insert([{
      review_id: reviewId,
      nickname: input.nickname?.trim() || 'STBC 부원',
      content: input.text.trim()
    }]);

    if (!error) {
      await fetchReviews();
      setCommentInputs({ ...commentInputs, [reviewId]: { nickname: '', text: '' } });
    }
  };

  const filteredReviews = reviews.filter(r =>
    r.book_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.nickname.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBooks = selectedGenre === '전체'
    ? ARCHIVE_BOOKS
    : ARCHIVE_BOOKS.filter(b => b.genre === selectedGenre);

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText('010-9294-2556');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div
      style={{
        fontFamily: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
        letterSpacing: '-0.025em'
      }}
      className="min-h-screen bg-[#FAF8F6] text-[#1E2421] selection:bg-[#E3AD97]/40"
    >
      {/* Pretendard CDN & 자간 보정 스타일 */}
      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css');
        body {
          font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, sans-serif;
          letter-spacing: -0.025em;
          word-break: keep-all;
        }
        h1, h2, h3 {
          letter-spacing: -0.035em;
        }
      `}</style>

      {/* 상단 네비게이션 */}
      <header className="sticky top-0 z-30 bg-[#FAF8F6]/90 backdrop-blur-md border-b border-[#E5DFD9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => setActiveTab('about')}
          >
            <img
              src="/logo.png"
              alt="ST BOOK CLUB 로고"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
              className="w-9 h-9 rounded-xl object-cover border border-[#12533C]/20"
            />
            <div className="w-9 h-9 rounded-xl bg-[#12533C] text-[#E3AD97] flex items-center justify-center shadow-xs hidden first:flex">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-[#12533C]">ST BOOK CLUB</span>
              <span className="hidden sm:inline-block ml-2 text-xs font-medium text-[#6C736F]">
                서울과학기술대학교 중앙 독서동아리
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-1 sm:gap-1.5">
            {[
              { id: 'about', label: '동아리 소개' },
              { id: 'books', label: '함께 읽은 책' },
              { id: 'reviews', label: 'STBC의 책장', badge: reviews.length },
              { id: 'faq', label: '안내 · 규정' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === tab.id
                    ? 'bg-[#12533C] text-white shadow-xs'
                    : 'text-[#4F5652] hover:bg-[#EFEBE6]'
                }`}
              >
                {tab.label}
                {tab.badge !== undefined && (
                  <span
                    className={`text-[11px] px-1.5 py-0.2 rounded-full font-bold ${
                      activeTab === tab.id
                        ? 'bg-[#E3AD97] text-[#12533C]'
                        : 'bg-[#E5DFD9] text-[#4F5652]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setIsApplyModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 bg-[#E3AD97] hover:bg-[#d89b82] text-[#12533C] text-sm font-bold px-4 py-2 rounded-full shadow-xs transition-all"
          >
            <Sparkles className="w-4 h-4" />
            상시모집 안내
          </button>
        </div>
      </header>

      {/* 히어로 섹션 (메인 캘린더 없이 깔끔한 브랜드 소개 & 바로가기) */}
      <section className="relative overflow-hidden bg-[#12533C] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3AD97]/20 text-[#E3AD97] text-xs font-semibold mb-5 border border-[#E3AD97]/30">
                <BookOpen className="w-3.5 h-3.5" />
                서울과학기술대학교 유일 중앙 독서동아리
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.18] mb-5">
                각자의 속도로 읽고,<br />
                <span className="text-[#E3AD97]">함께 머물며 이야기하는</span><br />
                ST BOOK CLUB
              </h1>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-8 max-w-xl">
                혼자서는 미루게 되는 독서를 함께 이어가고, 다정한 대화를 통해 생각의 폭을 넓힙니다.
                정기독서부터 사일런트 북클럽, 글쓰기 문집까지 나에게 맞는 방식으로 참여해 보세요.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => { setActiveTab('reviews'); setIsWriteOpen(true); }}
                  className="flex items-center gap-2 bg-[#E3AD97] hover:bg-[#d89b82] text-[#12533C] font-bold px-5 py-3 rounded-xl shadow-xs transition-all text-sm"
                >
                  <Plus className="w-4 h-4" />
                  STBC의 책장 기록하기
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold px-5 py-3 rounded-xl transition-all text-sm"
                >
                  부원 책장 둘러보기
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 우측 활동 사진 프리뷰 카드 */}
            <div className="md:col-span-5 grid grid-cols-2 gap-3">
              <div className="col-span-2 h-44 rounded-2xl overflow-hidden border border-white/15 bg-[#0d3f2d] relative">
                <img
                  src="/pic1.jpg"
                  alt="ST BOOK CLUB 독서 모임"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-xs text-xs text-white/95 font-medium">
                  제1학생회관 211호 · 교내외 카페 모임
                </div>
              </div>
              <div className="h-32 rounded-2xl overflow-hidden border border-white/15 bg-[#0d3f2d]">
                <img
                  src="/pic2.jpg"
                  alt="ST BOOK CLUB 활동 모습"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-32 rounded-2xl overflow-hidden border border-white/15 bg-[#0d3f2d]">
                <img
                  src="/pic3.jpg"
                  alt="ST BOOK CLUB 친목 및 행사"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 핵심 요약 바 */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-12 pt-7 border-t border-white/15 max-w-2xl">
            <div>
              <div className="text-lg sm:text-2xl font-bold text-[#E3AD97]">제1학생회관 211호</div>
              <div className="text-xs text-white/75 mt-1">동아리방 및 도서 대여</div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-bold text-white">주간 5개 트랙</div>
              <div className="text-xs text-white/75 mt-1">정독·우독서·우책소·사일런트·우글</div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-bold text-[#E3AD97]">{reviews.length}권</div>
              <div className="text-xs text-white/75 mt-1">STBC의 책장 누적 기록</div>
            </div>
          </div>
        </div>
      </section>

      {/* 메인 탭 콘텐츠 */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* 1. 동아리 소개 및 활동 안내 */}
        {activeTab === 'about' && (
          <div className="space-y-12">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
                <div>
                  <span className="text-xs font-bold uppercase text-[#12533C] bg-[#E3AD97]/40 px-2.5 py-1 rounded-md">
                    2027 활동 안내
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#1E2421] mt-2">
                    ST BOOK CLUB은 이렇게 활동합니다
                  </h2>
                </div>
                <p className="text-sm text-[#6C736F]">
                  원하는 요일과 활동만 골라 자유롭게 참여할 수 있습니다.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ACTIVITIES.map((act) => (
                  <div
                    key={act.id}
                    className="bg-white p-5 rounded-2xl border border-[#E5DFD9] shadow-2xs hover:border-[#12533C]/40 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#12533C]/10 text-[#12533C] mb-3">
                        {act.badge}
                      </span>
                      <h3 className="font-bold text-lg text-[#1E2421] mb-2">{act.title}</h3>
                      <p className="text-xs sm:text-[13px] text-[#525955] leading-relaxed mb-4">
                        {act.desc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#F0ECE7] space-y-1 text-[11px] text-[#6C736F]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#12533C] shrink-0" />
                        <span>{act.schedule}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#c7866c] shrink-0" />
                        <span>{act.place}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 공간 및 가입 배너 */}
            <div className="bg-white rounded-2xl border border-[#E5DFD9] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#12533C] bg-[#E3AD97]/50 px-2.5 py-0.5 rounded">
                  상시 모집 중
                </span>
                <h3 className="text-xl font-bold text-[#1E2421]">
                  함께 읽고 기록할 부원을 기다립니다
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-[#525955] pt-1">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#12533C]" /> 제1학생회관 211호
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#c7866c]" /> 신규 20,000원 / 기존 15,000원
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
                <a
                  href="https://buly.kr/Ga08yjV"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-[#12533C] hover:bg-[#0d3f2d] text-white font-semibold text-sm transition-all"
                >
                  가입 구글폼 <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setIsApplyModalOpen(true)}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-[#E3AD97] hover:bg-[#d89b82] text-[#12533C] font-bold text-sm transition-all"
                >
                  문의 · 세부 안내
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. 함께 읽은 책 */}
        {activeTab === 'books' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-extrabold text-[#1E2421] mb-1.5">함께 읽은 책</h2>
                <p className="text-sm text-[#6C736F]">
                  정기독서와 주간 모임, 심화 프로젝트에서 부원들과 함께 읽고 이야기를 나눈 도서입니다.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['전체', '소설/문학', 'SF/소설', '인문/과학'].map(genre => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      selectedGenre === genre
                        ? 'bg-[#12533C] text-white'
                        : 'bg-white border border-[#E5DFD9] text-[#525955] hover:bg-[#EFEBE6]'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {filteredBooks.map((book) => (
                <div
                  key={book.id}
                  className="bg-white rounded-2xl border border-[#E5DFD9] p-6 flex gap-5 shadow-2xs hover:border-[#12533C]/40 transition-all"
                >
                  <div className="w-24 h-32 shrink-0 rounded-xl bg-[#12533C] text-white p-3 flex flex-col justify-between">
                    <span className="text-[11px] text-[#E3AD97] font-medium leading-tight">{book.author}</span>
                    <span className="font-bold text-sm leading-snug">{book.title}</span>
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#E3AD97]/35 text-[#12533C]">
                          {book.term}
                        </span>
                        <span className="text-xs text-[#7D8480]">{book.genre}</span>
                      </div>
                      <h3 className="font-bold text-lg text-[#1E2421]">{book.title}</h3>
                      <p className="text-xs text-[#6C736F] mb-2">{book.author}</p>
                      <p className="text-sm text-[#4F5652] leading-relaxed">{book.summary}</p>
                    </div>
                    <button
                      onClick={() => {
                        setNewReview({ ...newReview, bookTitle: book.title, author: book.author });
                        setActiveTab('reviews');
                        setIsWriteOpen(true);
                      }}
                      className="mt-4 self-start text-xs font-bold text-[#12533C] hover:underline flex items-center gap-1"
                    >
                      STBC의 책장에 감상 남기기 <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. STBC의 책장 (부원 독서 기록 게시판) */}
        {activeTab === 'reviews' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#12533C] bg-[#E3AD97]/40 px-2.5 py-0.5 rounded mb-1.5">
                  회원 전용 독서 아카이브
                </div>
                <h2 className="text-2xl font-extrabold text-[#1E2421] mb-1">STBC의 책장</h2>
                <p className="text-sm text-[#6C736F]">
                  읽은 책의 별점, 인상 깊었던 문장, 짧은 감상을 기록하고 부원들과 의견을 나눠보세요.
                </p>
              </div>
              <button
                onClick={() => setIsWriteOpen(!isWriteOpen)}
                className="flex items-center justify-center gap-2 bg-[#12533C] hover:bg-[#0d3f2d] text-white font-semibold px-5 py-2.5 rounded-xl shadow-xs transition-all text-sm"
              >
                {isWriteOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {isWriteOpen ? '작성 창 닫기' : '책 기록 남기기'}
              </button>
            </div>

            {isWriteOpen && (
              <form
                onSubmit={handleAddReview}
                className="bg-white rounded-2xl border-2 border-[#12533C]/25 p-6 mb-8 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#EFEBE6] pb-3">
                  <h3 className="font-bold text-lg text-[#1E2421]">STBC의 책장에 새 기록 추가</h3>
                  <span className="text-xs text-[#6C736F]">단톡방 부원들과 함께 보는 공간입니다</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4F5652] mb-1">책 제목 *</label>
                    <input
                      type="text"
                      required
                      placeholder="예: 쇼코의 미소"
                      value={newReview.bookTitle}
                      onChange={(e) => setNewReview({ ...newReview, bookTitle: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6CF] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4F5652] mb-1">지은이</label>
                    <input
                      type="text"
                      placeholder="예: 최은영"
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6CF] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4F5652] mb-1">작성자 (이름/닉네임) *</label>
                    <input
                      type="text"
                      required
                      placeholder="예: 진서영"
                      value={newReview.nickname}
                      onChange={(e) => setNewReview({ ...newReview, nickname: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6CF] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4F5652] mb-1">별점</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6CF] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#12533C]"
                    >
                      <option value={5}>★★★★★ (5점)</option>
                      <option value={4}>★★★★☆ (4점)</option>
                      <option value={3}>★★★☆☆ (3점)</option>
                      <option value={2}>★★☆☆☆ (2점)</option>
                      <option value={1}>★☆☆☆☆ (1점)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4F5652] mb-1">삭제용 비밀번호</label>
                    <input
                      type="password"
                      placeholder="숫자 4자리 (기본 1234)"
                      value={newReview.password}
                      onChange={(e) => setNewReview({ ...newReview, password: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6CF] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4F5652] mb-1">인상 깊었던 문장 (선택)</label>
                  <input
                    type="text"
                    placeholder="책에서 밑줄 그었던 문장을 남겨보세요."
                    value={newReview.quote}
                    onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6CF] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#12533C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4F5652] mb-1">한 줄 평 및 감상 *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="책을 읽으며 남기고 싶은 생각이나 추천 이유를 편하게 적어주세요."
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6CF] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#12533C]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsWriteOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#6C736F] hover:bg-[#EFEBE6]"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#12533C] hover:bg-[#0d3f2d] text-white shadow-xs disabled:opacity-50"
                  >
                    {submitting ? '저장 중...' : '책장에 등록하기'}
                  </button>
                </div>
              </form>
            )}

            <div className="relative mb-6">
              <Search className="w-4 h-4 text-[#7D8480] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="책 제목, 지은이, 작성자 또는 내용 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#E5DFD9] text-sm focus:outline-none focus:border-[#12533C]"
              />
            </div>

            {loading ? (
              <div className="text-center py-16 text-[#6C736F] flex flex-col items-center gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#12533C]" />
                <span className="text-sm">STBC의 책장을 불러오고 있습니다...</span>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredReviews.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-2xl border border-[#E5DFD9] text-sm text-[#6C736F]">
                    아직 등록된 기록이 없거나 검색 결과가 없습니다. 첫 번째 책을 기록해 보세요.
                  </div>
                ) : (
                  filteredReviews.map((review) => {
                    const isExpanded = expandedReviewId === review.id;
                    const commentsList = review.comments || [];
                    return (
                      <article
                        key={review.id}
                        className="bg-white rounded-2xl border border-[#E5DFD9] p-6 shadow-2xs transition-all"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-bold text-lg text-[#1E2421]">{review.book_title}</h3>
                              <span className="text-sm text-[#6C736F]">| {review.author}</span>
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'fill-[#E3AD97] text-[#d49379]'
                                      : 'text-stone-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-[#7D8480]">
                            <span className="font-semibold text-[#12533C] bg-[#E3AD97]/30 px-2.5 py-1 rounded-md">
                              {review.nickname}
                            </span>
                            <span>{new Date(review.created_at).toLocaleDateString('ko-KR')}</span>
                            <button
                              onClick={() => handleDeleteReview(review)}
                              title="삭제"
                              className="text-stone-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {review.quote && (
                          <blockquote className="my-3 px-4 py-3 rounded-xl bg-[#FAF8F6] border-l-4 border-[#E3AD97] text-sm text-[#3F4542] flex gap-2">
                            <Quote className="w-4 h-4 text-[#12533C] shrink-0 mt-0.5" />
                            <span>{review.quote}</span>
                          </blockquote>
                        )}

                        <p className="text-[#1E2421] text-sm sm:text-[15px] leading-relaxed whitespace-pre-line mt-3">
                          {review.content}
                        </p>

                        <div className="flex items-center gap-4 mt-5 pt-4 border-t border-[#F0ECE7]">
                          <button
                            onClick={() => handleLike(review)}
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#525955] hover:text-[#c7866c] transition-colors"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                review.likes > 0 ? 'fill-[#E3AD97] text-[#c7866c]' : ''
                              }`}
                            />
                            공감 {review.likes || 0}
                          </button>
                          <button
                            onClick={() => setExpandedReviewId(isExpanded ? null : review.id)}
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#525955] hover:text-[#12533C] transition-colors"
                          >
                            <MessageSquare className="w-4 h-4" />
                            댓글 {commentsList.length}개
                          </button>
                        </div>

                        {(isExpanded || commentsList.length > 0) && (
                          <div className="mt-4 bg-[#FAF8F6] rounded-xl p-4 space-y-3">
                            {commentsList.map((c) => (
                              <div
                                key={c.id}
                                className="text-sm flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 border-b border-[#EAE4DD] last:border-0 pb-2 last:pb-0"
                              >
                                <span className="font-bold text-xs text-[#12533C] shrink-0">
                                  {c.nickname}
                                </span>
                                <span className="text-[#2D3330] flex-1">{c.content}</span>
                              </div>
                            ))}

                            <div className="flex flex-col sm:flex-row gap-2 pt-1">
                              <input
                                type="text"
                                placeholder="이름"
                                value={commentInputs[review.id]?.nickname || ''}
                                onChange={(e) =>
                                  setCommentInputs({
                                    ...commentInputs,
                                    [review.id]: { ...commentInputs[review.id], nickname: e.target.value }
                                  })
                                }
                                className="sm:w-28 px-3 py-2 rounded-lg border border-[#DCD6CF] bg-white text-xs focus:outline-none focus:border-[#12533C]"
                              />
                              <div className="flex flex-1 gap-2">
                                <input
                                  type="text"
                                  placeholder="댓글을 남겨보세요..."
                                  value={commentInputs[review.id]?.text || ''}
                                  onChange={(e) =>
                                    setCommentInputs({
                                      ...commentInputs,
                                      [review.id]: { ...commentInputs[review.id], text: e.target.value }
                                    })
                                  }
                                  onKeyDown={(e) => e.key === 'Enter' && handleAddComment(review.id)}
                                  className="flex-1 px-3 py-2 rounded-lg border border-[#DCD6CF] bg-white text-xs focus:outline-none focus:border-[#12533C]"
                                />
                                <button
                                  onClick={() => handleAddComment(review.id)}
                                  className="px-3.5 py-2 rounded-lg bg-[#12533C] text-white text-xs font-semibold hover:bg-[#0d3f2d] flex items-center gap-1"
                                >
                                  <Send className="w-3.5 h-3.5" /> 등록
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}

        {/* 4. FAQ 및 내부 지침 안내 */}
        {activeTab === 'faq' && (
          <div className="max-w-3xl mx-auto space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="w-5 h-5 text-[#12533C]" />
                <h2 className="text-2xl font-extrabold text-[#1E2421]">자주 묻는 질문</h2>
              </div>
              <p className="text-sm text-[#6C736F] mb-6">
                가입 전이나 활동 중 궁금해하시는 내용을 정리했습니다.
              </p>

              <div className="space-y-3">
                {FAQS.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#E5DFD9] overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between font-bold text-sm sm:text-base text-[#1E2421] hover:bg-[#FAF8F6] transition-colors"
                    >
                      <span>Q. {item.q}</span>
                      {openFaq === idx ? (
                        <ChevronUp className="w-5 h-5 text-[#12533C] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#7D8480] shrink-0" />
                      )}
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-5 pt-2 text-sm text-[#4F5652] leading-relaxed border-t border-[#F2EEE9]">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 동아리방 및 운영 지침 요약 */}
            <div className="bg-white rounded-2xl border border-[#E5DFD9] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#12533C] font-bold text-base">
                <ShieldAlert className="w-5 h-5" />
                <span>동아리방 이용 및 운영 지침</span>
              </div>
              <ul className="space-y-2 text-sm text-[#4F5652] leading-relaxed list-disc pl-5">
                <li>
                  <strong>회비 규정:</strong> 가입비(신규 20,000원 / 기존 15,000원) 납부 후 단순 변심 또는 단기 가입 후 탈퇴 시 환불은 불가합니다.
                </li>
                <li>
                  <strong>동아리방(제1학생회관 211호) 관리:</strong> 1일 이상 개인 물품 보관 시 이름과 보관 기한을 기재한 네임택 부착이 필수이며, 월말 대청소 시 미기재·기한 초과 물품은 일괄 정리됩니다.
                </li>
                <li>
                  <strong>도서 대여 및 퇴실:</strong> 비치 도서 대여 시 화이트보드에 수기 기록 후 이용하며, 마지막 퇴실자는 냉난방기·조명 소등 및 세콤 경비 전환을 확인합니다.
                </li>
                <li>
                  <strong>공동체 운영 원칙:</strong> 동아리 활동 분위기를 저해하거나 부원 간 불화를 유발하는 행위 시 회장단 및 운영진 권한으로 주의 및 제명 조치될 수 있습니다.
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* 푸터 */}
      <footer className="border-t border-[#E5DFD9] bg-[#F2EEE9] mt-16 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#5C635F]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-bold text-[#12533C]">
              <Bookmark className="w-4 h-4" />
              <span>ST BOOK CLUB · 서울과학기술대학교 중앙 독서동아리</span>
            </div>
            <p className="text-xs text-[#7D8480]">
              제1학생회관 211호 | 회장 진서영 (010-9294-2556)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-medium">
            <a
              href="https://instagram.com/stbookclub_"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#12533C] transition-colors"
            >
              Instagram @stbookclub_
            </a>
            <a
              href="https://open.kakao.com/o/skLwrYIi"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#12533C] transition-colors"
            >
              오픈채팅 문의
            </a>
            <button
              onClick={() => setIsApplyModalOpen(true)}
              className="text-[#12533C] font-bold hover:underline"
            >
              가입 안내
            </button>
          </div>
        </div>
      </footer>

      {/* 가입 및 문의 모달 */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E5DFD9] relative">
            <button
              onClick={() => setIsApplyModalOpen(false)}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-11 h-11 rounded-xl bg-[#12533C] text-[#E3AD97] flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-[#1E2421] mb-1.5">
              ST BOOK CLUB 가입 안내
            </h3>
            <p className="text-sm text-[#525955] leading-relaxed mb-4">
              학년·전공 무관하게 상시 모집합니다. 구글폼 작성 후 오픈채팅으로 연락해 주시면 안내해 드립니다.
            </p>
            <div className="bg-[#FAF8F6] rounded-xl p-4 space-y-2.5 text-xs text-[#3F4542] mb-5 border border-[#E5DFD9]">
              <div>
                <strong>• 동아리방:</strong> 제1학생회관 211호
              </div>
              <div>
                <strong>• 가입비:</strong> 신규 20,000원 / 기존 15,000원 (단순 변심 환불 불가)
              </div>
              <div>
                <strong>• 공식 인스타그램:</strong> @stbookclub_
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-[#EAE4DD]">
                <span>
                  <strong>• 회장 진서영:</strong> 010-9294-2556
                </span>
                <button
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-[#DCD6CF] font-semibold text-[#12533C] hover:bg-[#EFEBE6]"
                >
                  {copiedPhone ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> 복사됨
                    </>
                  ) : (
                    '번호 복사'
                  )}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="https://buly.kr/Ga08yjV"
                target="_blank"
                rel="noreferrer"
                className="py-3 rounded-xl bg-[#12533C] hover:bg-[#0d3f2d] text-white font-semibold text-sm text-center transition-all"
              >
                가입 구글폼 열기
              </a>
              <a
                href="https://open.kakao.com/o/skLwrYIi"
                target="_blank"
                rel="noreferrer"
                className="py-3 rounded-xl bg-[#E3AD97] hover:bg-[#d89b82] text-[#12533C] font-bold text-sm text-center transition-all"
              >
                카카오 오픈채팅
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
