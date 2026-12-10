import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { 
  BookOpen, MessageSquare, Sparkles, Calendar, MapPin, 
  Users, Heart, Star, Plus, Search, HelpCircle, 
  ChevronDown, ChevronUp, Send, Trash2, CheckCircle2,
  Bookmark, Quote, ArrowRight, X, Loader2
} from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

const RECOMMENDED_BOOKS = [
  { id: 1, title: "소년이 온다", author: "한강", genre: "소설/문학", term: "2026-1학기 정기도서", summary: "역사의 상처와 인간의 존엄성에 대해 깊이 있는 토론을 나눴던 3월의 선정 도서입니다.", color: "bg-amber-800" },
  { id: 2, title: "물고기는 존재하지 않는다", author: "룰루 밀러", genre: "에세이/과학", term: "2026-1학기 정기도서", summary: "질서와 혼돈 속에서 삶의 의미를 찾아가는 여정을 함께 이야기했습니다.", color: "bg-teal-800" },
  { id: 3, title: "다정한 것이 살아남는다", author: "브라이언 헤어", genre: "인문/사회", term: "2025-2학기 정기도서", summary: "진화의 핵심 열쇠인 '다정함'과 공동체의 가치에 대해 뜨거운 발제가 오갔습니다.", color: "bg-stone-700" },
  { id: 4, title: "불편한 편의점", author: "김호연", genre: "소설/문학", term: "신입생 환영 도서", summary: "독서 초심자도 부담 없이 읽고 각자의 따뜻한 경험을 나눌 수 있었던 책입니다.", color: "bg-orange-800" }
];

const FAQS = [
  { q: "책을 많이 안 읽어본 사람도 가입할 수 있나요?", a: "물론입니다! 책갈피는 '다독'보다 '함께 읽고 이야기하는 즐거움'을 중요하게 생각합니다. 발제문 작성 부담 없이 편하게 생각만 나눠주셔도 충분해요." },
  { q: "정기 모임은 언제, 어디서 진행되나요?", a: "매주 목요일 오후 6시 30분, 학생회관 동아리방 또는 교내 스터디룸에서 약 1시간 30분 동안 진행됩니다. 시험 기간 2주 전부터는 모임을 쉬어갑니다." },
  { q: "지정 도서만 읽어야 하나요?", a: "격주로 정기 지정 도서를 함께 읽고, 나머지 주에는 각자 자유롭게 읽은 책을 소개하는 '자유 책 수다' 시간을 가집니다." },
  { q: "회비는 얼마이고 어디에 쓰이나요?", a: "학기당 15,000원이며, 전액 모임 다과비, 도서 지원 및 문집 제작에 투명하게 사용됩니다." }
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
  const [copiedContact, setCopiedContact] = useState(false);

  const [newReview, setNewReview] = useState({
    bookTitle: '', author: '', nickname: '', rating: 5, quote: '', content: '', password: ''
  });
  const [commentInputs, setCommentInputs] = useState({});
  const [expandedReviewId, setExpandedReviewId] = useState(null);

  const fetchReviews = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data: reviewsData, error } = await supabase
      .from('reviews')
      .select('*, comments(*)')
      .order('created_at', { ascending: false });

    if (!error && reviewsData) {
      setReviews(reviewsData);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newReview.bookTitle.trim() || !newReview.content.trim() || !newReview.nickname.trim()) return;
    if (!supabase) {
      alert("Supabase 환경변수가 설정되지 않았습니다.");
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from('reviews').insert([{
      book_title: newReview.bookTitle,
      author: newReview.author || '작자 미상',
      nickname: newReview.nickname,
      rating: Number(newReview.rating),
      quote: newReview.quote,
      content: newReview.content,
      password: newReview.password || '1234',
      likes: 0
    }]);

    if (!error) {
      await fetchReviews();
      setNewReview({ bookTitle: '', author: '', nickname: '', rating: 5, quote: '', content: '', password: '' });
      setIsWriteOpen(false);
    } else {
      alert("저장 중 오류가 발생했습니다: " + error.message);
    }
    setSubmitting(false);
  };

  const handleLike = async (review) => {
    if (!supabase) return;
    const newLikes = (review.likes || 0) + 1;
    setReviews(reviews.map(r => r.id === review.id ? { ...r, likes: newLikes } : r));
    await supabase.from('reviews').update({ likes: newLikes }).eq('id', review.id);
  };

  const handleDeleteReview = async (review) => {
    const inputPw = window.prompt('작성 시 설정한 비밀번호를 입력하세요:');
    if (inputPw === null) return;
    if (inputPw === review.password || inputPw === 'admin1234') {
      await supabase.from('reviews').delete().eq('id', review.id);
      setReviews(reviews.filter(r => r.id !== review.id));
    } else {
      alert('비밀번호가 일치하지 않습니다.');
    }
  };

  const handleAddComment = async (reviewId) => {
    const input = commentInputs[reviewId];
    if (!input || !input.text?.trim() || !supabase) return;

    const { error } = await supabase.from('comments').insert([{
      review_id: reviewId,
      nickname: input.nickname?.trim() || '익명 부원',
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
    ? RECOMMENDED_BOOKS
    : RECOMMENDED_BOOKS.filter(b => b.genre === selectedGenre);

  const handleCopyContact = () => {
    navigator.clipboard?.writeText('bookmark_univ_official');
    setCopiedContact(true);
    setTimeout(() => setCopiedContact(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2C2A29] font-sans selection:bg-amber-200">
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E6E0D6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('about')}>
            <div className="w-9 h-9 rounded-xl bg-[#3D5A45] text-white flex items-center justify-center shadow-sm">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-[#1F2421]">책갈피</span>
              <span className="hidden sm:inline-block ml-2 text-xs font-medium text-[#7A7267]">중앙 독서동아리</span>
            </div>
          </div>

          <nav className="flex items-center gap-1 sm:gap-2">
            {[
              { id: 'about', label: '동아리 소개' },
              { id: 'books', label: '함께 읽은 책' },
              { id: 'reviews', label: '자유 책장', badge: reviews.length },
              { id: 'faq', label: '활동 안내' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === tab.id ? 'bg-[#3D5A45] text-white shadow-sm' : 'text-[#5C554C] hover:bg-[#EFECE6]'
                }`}
              >
                {tab.label}
                {tab.badge !== undefined && (
                  <span className={`text-xs px-1.5 py-0.2 rounded-full ${
                    activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-[#E6E0D6] text-[#5C554C]'
                  }`}>{tab.badge}</span>
                )}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setIsApplyModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 bg-[#D97736] hover:bg-[#C26527] text-white text-sm font-semibold px-4 py-2 rounded-full shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4" />
            신입부원 모집
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-[#E6E0D6] bg-gradient-to-b from-[#F4EFE6] to-[#FAF8F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3D5A45]/10 text-[#3D5A45] text-xs font-semibold mb-5">
              <BookOpen className="w-3.5 h-3.5" />
              문장 사이에 머무는 우리들의 시간
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1F2421] leading-tight tracking-tight mb-5">
              혼자 읽으면 한 권의 책,<br />
              <span className="text-[#3D5A45]">함께 나누면 하나의 세계</span>가 됩니다.
            </h1>
            <p className="text-base sm:text-lg text-[#5C554C] leading-relaxed mb-8">
              책갈피는 매주 한 권의 책과 다정한 대화를 나누는 대학교 중앙 독서동아리입니다. 
              부원들이 자유롭게 남긴 책 감상평을 둘러보고, 여러분의 인생 책도 소개해 주세요!
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => { setActiveTab('reviews'); setIsWriteOpen(true); }}
                className="flex items-center gap-2 bg-[#3D5A45] hover:bg-[#2F4635] text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-all"
              >
                <Plus className="w-5 h-5" />
                책 감상평 남기기
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className="flex items-center gap-2 bg-white hover:bg-[#F2EFE9] text-[#2C2A29] border border-[#DCD5C9] font-semibold px-6 py-3.5 rounded-xl transition-all"
              >
                자유 책장 둘러보기
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-12 pt-8 border-t border-[#E6E0D6]/80 max-w-xl">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#1F2421]">매주 목요일</div>
              <div className="text-xs sm:text-sm text-[#7A7267] mt-1">18:30 정기 독서모임</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#3D5A45]">42명</div>
              <div className="text-xs sm:text-sm text-[#7A7267] mt-1">현재 활동 중인 부원</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#D97736]">{reviews.length}편</div>
              <div className="text-xs sm:text-sm text-[#7A7267] mt-1">기록된 책 감상평</div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {activeTab === 'about' && (
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-[#1F2421] mb-2">책갈피는 어떤 동아리인가요?</h2>
              <p className="text-[#6E675F] mb-8">처음 오시는 분들도 어색함 없이 스며들 수 있도록 편안한 분위기를 지향합니다.</p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-[#E6E0D6] shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">부담 없는 자유 토론</h3>
                  <p className="text-sm text-[#5C554C] leading-relaxed">
                    어려운 비평이나 긴 발제문이 없어도 괜찮아요. "이 장면이 좋았다", "나라면 이렇게 했을 것 같다" 같은 솔직한 감상을 나눕니다.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#E6E0D6] shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#3D5A45] flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">지정 도서 + 자유 도서</h3>
                  <p className="text-sm text-[#5C554C] leading-relaxed">
                    부원 투표를 통해 선정한 이달의 책을 함께 읽기도 하고, 각자 평소 읽고 싶었던 책을 가져와 추천하는 시간도 가집니다.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#E6E0D6] shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#D97736] flex items-center justify-center mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">다채로운 문화 활동</h3>
                  <p className="text-sm text-[#5C554C] leading-relaxed">
                    독립서점 투어, 도서관 북피크닉, 학기 말 동아리 문집 발간, 영화 원작 비교 감상회 등 책과 연결된 소모임이 열립니다.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6E0D6] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#3D5A45]">Regular Meeting</span>
                <h3 className="text-xl font-bold text-[#1F2421]">정기 모임 안내</h3>
                <div className="flex flex-wrap gap-4 text-sm text-[#5C554C] pt-1">
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#D97736]" /> 매주 목요일 오후 6시 30분</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#3D5A45]" /> 제1학생회관 304호 동아리방</span>
                </div>
              </div>
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#1F2421] hover:bg-[#363D39] text-white font-semibold text-sm transition-all"
              >
                가입 문의 및 신청하기
              </button>
            </div>
          </div>
        )}

        {activeTab === 'books' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-[#1F2421] mb-2">함께 읽은 책 아카이브</h2>
                <p className="text-[#6E675F]">책갈피 부원들이 정기 모임에서 함께 읽고 치열하게 이야기 나눈 도서들입니다.</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['전체', '소설/문학', '인문/사회', '에세이/과학'].map(genre => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedGenre === genre ? 'bg-[#3D5A45] text-white' : 'bg-white border border-[#E6E0D6] text-[#5C554C] hover:bg-[#F2EFE9]'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {filteredBooks.map((book) => (
                <div key={book.id} className="bg-white rounded-2xl border border-[#E6E0D6] p-6 flex gap-5 shadow-sm hover:shadow-md transition-all">
                  <div className={`w-24 h-32 shrink-0 rounded-lg ${book.color} text-white p-3 flex flex-col justify-between shadow-inner`}>
                    <span className="text-[10px] opacity-80 leading-tight">{book.author}</span>
                    <span className="font-bold text-sm leading-snug break-keep">{book.title}</span>
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#F4EFE6] text-[#3D5A45]">{book.term}</span>
                        <span className="text-xs text-[#8C8377]">{book.genre}</span>
                      </div>
                      <h3 className="font-bold text-lg text-[#1F2421]">{book.title}</h3>
                      <p className="text-xs text-[#7A7267] mb-2">{book.author} 지음</p>
                      <p className="text-sm text-[#5C554C] leading-relaxed">{book.summary}</p>
                    </div>
                    <button
                      onClick={() => {
                        setNewReview({ ...newReview, bookTitle: book.title, author: book.author });
                        setActiveTab('reviews');
                        setIsWriteOpen(true);
                      }}
                      className="mt-4 self-start text-xs font-semibold text-[#D97736] hover:underline flex items-center gap-1"
                    >
                      이 책에 대한 감상평 쓰기 <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1F2421] mb-1">자유 책장 (감상평 게시판)</h2>
                <p className="text-sm text-[#6E675F]">로그인 없이 누구나 자유롭게 읽은 책의 한 줄 평과 감상을 남길 수 있습니다.</p>
              </div>
              <button
                onClick={() => setIsWriteOpen(!isWriteOpen)}
                className="flex items-center justify-center gap-2 bg-[#3D5A45] hover:bg-[#2F4635] text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all"
              >
                {isWriteOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {isWriteOpen ? '작성 닫기' : '새 감상평 작성'}
              </button>
            </div>

            {isWriteOpen && (
              <form onSubmit={handleAddReview} className="bg-white rounded-2xl border-2 border-[#3D5A45]/30 p-6 mb-8 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
                  <h3 className="font-bold text-lg text-[#1F2421]">📖 새로운 책 감상평 남기기</h3>
                  <span className="text-xs text-[#7A7267]">* 모든 부원에게 실시간 공유됩니다</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C554C] mb-1">책 제목 *</label>
                    <input
                      type="text" required placeholder="예: 모순"
                      value={newReview.bookTitle}
                      onChange={(e) => setNewReview({ ...newReview, bookTitle: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD5C9] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#3D5A45]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C554C] mb-1">지은이</label>
                    <input
                      type="text" placeholder="예: 양귀자"
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD5C9] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#3D5A45]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C554C] mb-1">작성자 (학번/닉네임) *</label>
                    <input
                      type="text" required placeholder="예: 26학번 김책갈피"
                      value={newReview.nickname}
                      onChange={(e) => setNewReview({ ...newReview, nickname: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD5C9] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#3D5A45]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C554C] mb-1">별점</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD5C9] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#3D5A45]"
                    >
                      <option value={5}>★★★★★ (5점 - 인생 책!)</option>
                      <option value={4}>★★★★☆ (4점 - 추천해요)</option>
                      <option value={3}>★★★☆☆ (3점 - 흥미로웠어요)</option>
                      <option value={2}>★★☆☆☆ (2점 - 아쉬웠어요)</option>
                      <option value={1}>★☆☆☆☆ (1점 - 취향이 아니었어요)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C554C] mb-1">삭제용 비밀번호</label>
                    <input
                      type="password" placeholder="숫자 4자리 (기본 1234)"
                      value={newReview.password}
                      onChange={(e) => setNewReview({ ...newReview, password: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD5C9] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#3D5A45]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C554C] mb-1">인상 깊었던 문장 (선택)</label>
                  <input
                    type="text" placeholder="책 속에서 밑줄 긋고 싶었던 문장을 적어주세요."
                    value={newReview.quote}
                    onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD5C9] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#3D5A45]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C554C] mb-1">자유 감상평 *</label>
                  <textarea
                    rows={4} required placeholder="책을 읽으며 느낀 점, 부원들에게 추천하고 싶은 이유를 자유롭게 적어주세요."
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD5C9] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#3D5A45]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setIsWriteOpen(false)} className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#6E675F] hover:bg-[#EFECE6]">취소</button>
                  <button type="submit" disabled={submitting} className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#3D5A45] hover:bg-[#2F4635] text-white shadow-sm disabled:opacity-50">
                    {submitting ? '등록 중...' : '감상평 등록하기'}
                  </button>
                </div>
              </form>
            )}

            <div className="relative mb-6">
              <Search className="w-4 h-4 text-[#8C8377] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text" placeholder="책 제목, 지은이, 작성자 또는 내용으로 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#E6E0D6] text-sm focus:outline-none focus:border-[#3D5A45]"
              />
            </div>

            {loading ? (
              <div className="text-center py-16 text-[#7A7267] flex flex-col items-center gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#3D5A45]" />
                <span>책장에서 감상평을 불러오는 중입니다...</span>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredReviews.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-2xl border border-[#E6E0D6] text-[#7A7267]">
                    아직 등록된 감상평이 없거나 검색 결과가 없습니다. 첫 번째 감상평을 남겨보세요!
                  </div>
                ) : (
                  filteredReviews.map((review) => {
                    const isExpanded = expandedReviewId === review.id;
                    const commentsList = review.comments || [];
                    return (
                      <article key={review.id} className="bg-white rounded-2xl border border-[#E6E0D6] p-6 shadow-sm transition-all">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-bold text-lg text-[#1F2421]">{review.book_title}</h3>
                              <span className="text-sm text-[#7A7267]">| {review.author}</span>
                            </div>
                            <div className="flex items-center gap-1 mt-1 text-amber-500">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-[#8C8377]">
                            <span className="font-medium text-[#5C554C] bg-[#F4EFE6] px-2.5 py-1 rounded-md">{review.nickname}</span>
                            <span>{new Date(review.created_at).toLocaleDateString('ko-KR')}</span>
                            <button onClick={() => handleDeleteReview(review)} title="삭제" className="text-stone-400 hover:text-red-500 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {review.quote && (
                          <blockquote className="my-3 px-4 py-3 rounded-xl bg-[#FAF8F5] border-l-4 border-[#3D5A45] text-sm italic text-[#4A443D] flex gap-2">
                            <Quote className="w-4 h-4 text-[#3D5A45] shrink-0 mt-0.5" />
                            <span>{review.quote}</span>
                          </blockquote>
                        )}

                        <p className="text-[#2C2A29] text-sm sm:text-base leading-relaxed whitespace-pre-line mt-3">{review.content}</p>

                        <div className="flex items-center gap-4 mt-5 pt-4 border-t border-[#F0ECE4]">
                          <button
                            onClick={() => handleLike(review)}
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#5C554C] hover:text-rose-600 transition-colors"
                          >
                            <Heart className={`w-4 h-4 ${review.likes > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
                            공감 {review.likes || 0}
                          </button>
                          <button
                            onClick={() => setExpandedReviewId(isExpanded ? null : review.id)}
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#5C554C] hover:text-[#3D5A45] transition-colors"
                          >
                            <MessageSquare className="w-4 h-4" />
                            댓글 {commentsList.length}개
                          </button>
                        </div>

                        {(isExpanded || commentsList.length > 0) && (
                          <div className="mt-4 bg-[#FAF8F5] rounded-xl p-4 space-y-3">
                            {commentsList.map((c) => (
                              <div key={c.id} className="text-sm flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 border-b border-[#ECE6DC] last:border-0 pb-2 last:pb-0">
                                <span className="font-semibold text-xs text-[#3D5A45] shrink-0">{c.nickname}</span>
                                <span className="text-[#3A3632] flex-1">{c.content}</span>
                              </div>
                            ))}

                            <div className="flex flex-col sm:flex-row gap-2 pt-1">
                              <input
                                type="text" placeholder="닉네임"
                                value={commentInputs[review.id]?.nickname || ''}
                                onChange={(e) => setCommentInputs({
                                  ...commentInputs,
                                  [review.id]: { ...commentInputs[review.id], nickname: e.target.value }
                                })}
                                className="sm:w-28 px-3 py-2 rounded-lg border border-[#DCD5C9] bg-white text-xs focus:outline-none"
                              />
                              <div className="flex flex-1 gap-2">
                                <input
                                  type="text" placeholder="따뜻한 한마디나 책 이야기를 남겨보세요..."
                                  value={commentInputs[review.id]?.text || ''}
                                  onChange={(e) => setCommentInputs({
                                    ...commentInputs,
                                    [review.id]: { ...commentInputs[review.id], text: e.target.value }
                                  })}
                                  onKeyDown={(e) => e.key === 'Enter' && handleAddComment(review.id)}
                                  className="flex-1 px-3 py-2 rounded-lg border border-[#DCD5C9] bg-white text-xs focus:outline-none"
                                />
                                <button
                                  onClick={() => handleAddComment(review.id)}
                                  className="px-3.5 py-2 rounded-lg bg-[#3D5A45] text-white text-xs font-semibold hover:bg-[#2F4635] flex items-center gap-1"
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

        {activeTab === 'faq' && (
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-2.5 mb-2">
              <HelpCircle className="w-6 h-6 text-[#3D5A45]" />
              <h2 className="text-2xl font-bold text-[#1F2421]">자주 묻는 질문 (FAQ)</h2>
            </div>
            <p className="text-[#6E675F] mb-8">신입 부원분들이 가장 궁금해하시는 내용을 모았습니다.</p>

            <div className="space-y-3">
              {FAQS.map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-[#E6E0D6] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between font-bold text-[#1F2421] hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span>Q. {item.q}</span>
                    {openFaq === idx ? <ChevronUp className="w-5 h-5 text-[#3D5A45]" /> : <ChevronDown className="w-5 h-5 text-[#8C8377]" />}
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#5C554C] leading-relaxed border-t border-[#F4EFE6]">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[#E6E0D6] bg-[#F4EFE6] mt-16 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#6E675F]">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#3D5A45]" />
            <span className="font-bold text-[#1F2421]">대학교 중앙 독서동아리 책갈피</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Instagram: @bookmark_univ_official</span>
            <button onClick={() => setIsApplyModalOpen(true)} className="text-[#3D5A45] font-semibold hover:underline">
              신입부원 모집 안내
            </button>
          </div>
        </div>
      </footer>

      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E6E0D6] relative">
            <button onClick={() => setIsApplyModalOpen(false)} className="absolute right-4 top-4 text-stone-400 hover:text-stone-700">
              <X className="w-5 h-5" />
            </button>
            <div className="w-11 h-11 rounded-xl bg-[#3D5A45]/10 text-[#3D5A45] flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#1F2421] mb-2">책갈피 신입부원 모집 안내</h3>
            <p className="text-sm text-[#5C554C] leading-relaxed mb-4">
              전공·학년 무관! 책을 좋아하는 마음 하나면 충분합니다. 정기 모임 참관 신청도 언제든 환영해요.
            </p>
            <div className="bg-[#FAF8F5] rounded-xl p-4 space-y-2 text-xs text-[#4A443D] mb-5 border border-[#E6E0D6]">
              <div><strong>• 정기 모임:</strong> 매주 목요일 18:30 (제1학생회관 304호)</div>
              <div><strong>• 지원 방법:</strong> 공식 인스타그램 DM 또는 오픈채팅 문의</div>
              <div className="flex items-center justify-between pt-1">
                <span><strong>• 공식 인스타:</strong> @bookmark_univ_official</span>
                <button
                  onClick={handleCopyContact}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-[#DCD5C9] font-semibold text-[#3D5A45] hover:bg-[#F2EFE9]"
                >
                  {copiedContact ? <><CheckCircle2 className="w-3.5 h-3.5" /> 복사됨</> : '아이디 복사'}
                </button>
              </div>
            </div>
            <button
              onClick={() => setIsApplyModalOpen(false)}
              className="w-full py-3 rounded-xl bg-[#3D5A45] hover:bg-[#2F4635] text-white font-semibold text-sm transition-all"
            >
              확인했습니다
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
