import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { 
  BookOpen, MessageSquare, Sparkles, Calendar, MapPin, 
  Users, Heart, Star, Plus, Search, HelpCircle, 
  ChevronDown, ChevronUp, Send, Trash2, CheckCircle2,
  Quote, ArrowRight, X, Loader2, ExternalLink, FileText, Camera
} from 'lucide-react';

const supabaseUrl = "https://dlxyvgjvpahujjeypfrt.supabase.co";
const supabaseKey = "sb_publishable_2u4XtCZHGMUqDJGI9cs0RQ_x6hYAqTi";
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

const ARCHIVE_BOOKS = [
  { 
    id: 1, 
    title: "모순", 
    author: "양귀자", 
    genre: "소설/문학", 
    term: "2026-2학기 1차 정기독서", 
    dateInfo: "2026. 10. 02 (금) 18:30 · 다빈치관 219호",
    summary: "\"인생은 탐구하면서 살아가는 것이 아니라, 살아가면서 탐구하는 것이다.\" 가난하지만 치열한 어머니와 부유하지만 공허한 이모, 안정감과 위태로운 낭만 사이에서 삶의 방향을 함께 고민합니다.", 
    color: "bg-[#12533C]",
    hasWorksheet: false
  },
  { 
    id: 2, 
    title: "싯다르타", 
    author: "헤르만 헤세", 
    genre: "고전/철학", 
    term: "정기독서 아카이브", 
    dateInfo: "조별 발제 및 심화 토론 완료",
    summary: "바라문 청년에서 사문, 상인, 그리고 강가의 뱃사공에 이르기까지, 가르침이 아닌 직접 경험과 강물의 소리를 통해 '우주적 자아'와 시간의 동시성을 깨닫는 여정을 탐구했습니다.", 
    color: "bg-[#1B4332]",
    hasWorksheet: true,
    worksheetDetails: {
      quote: "지식은 전달할 수 있지만 지혜는 불가하네. 세계는 순간순간마다 완전한 것이네.",
      questions: [
        "1장. 스승들의 가르침과 실제 삶 사이의 간극을 파고드는 싯다르타의 회의주의는 오만함일까, 정당한 직관일까?",
        "2장. 사문들의 고행과 명상이 주정뱅이의 음주와 다를 바 없다는 싯다르타의 비판에 동의하는가?",
        "4장. 거창한 이상이나 진리를 추구하는 일이 때로는 '진짜 나 자신'을 직면하지 않으려는 회피 수단이 될 수 있을까?",
        "10장. 조건 없는 사랑과 인내가 상대방에게는 왜 폭력이나 감옥처럼 느껴질 수 있을까?",
        "심화. 세상의 부조리와 모순을 초연히 넘겨야 할까, 아니면 있는 그대로 인정하고 사랑해야 할까?"
      ],
      discussionHighlights: [
        {
          group: "5조 토론 하이라이트",
          points: [
            "수미상관 구조: 아버지에게 반항해 집을 나섰던 싯다르타가 아들의 반항을 겪으며 비로소 아버지를 이해하고 세대의 순환을 깨닫는 구성이 인상적임.",
            "고독 vs 관계: 진정한 자아 성찰에는 혼자만의 사색이 필수적이라는 시각과, 인간은 타인과의 관계 속에서 증명된다는 비판적 시각이 맞섬.",
            "중도(中道)의 태도: 극단적 금욕과 극단적 쾌락을 모두 겪은 뒤 깨달은 균형 잡힌 삶의 태도가 중요함."
          ]
        },
        {
          group: "6조 토론 하이라이트",
          points: [
            "AI 시대의 지식과 지혜: AI가 지식을 대신하는 시대일수록 과정을 직접 겪으며 결과를 평가할 줄 아는 인간만의 지혜와 역량이 중요함.",
            "부조리에 대한 태도: 개인은 순응하더라도 사회는 부조리를 인식하고 개선하려는 노력을 멈추지 말아야 함.",
            "결핍의 가치: 모든 것을 통달한 무미건조한 상태보다 결핍과 목표가 있는 삶이 우리를 움직이는 원동력이 됨."
          ]
        }
      ]
    }
  }
];

const PROGRAMS = [
  {
    badge: "학기당 2회 · 지정 도서",
    title: "정기독서",
    desc: "부원 투표로 선정된 도서를 함께 읽고, 조별로 모여 활동지를 바탕으로 정해진 발표자 없이 자유롭고 깊이 있는 대화를 나눕니다."
  },
  {
    badge: "매주 2회 · 자유 도서",
    title: "우책소 (우리가 읽은 책 소개)",
    desc: "각자 읽고 있는 책을 가져와 인상 깊었던 구절과 추천 이유를 나눕니다. 책을 다 읽지 않았거나 추천받고 싶은 분도 편하게 참여할 수 있어요."
  },
  {
    badge: "매주 2회 · 지정 도서",
    title: "우독서",
    desc: "한 학기 동안 한 권(또는 단편집)을 선정해 매주 정해진 챕터를 함께 읽고, 혼자 읽을 때 놓쳤던 시선을 발견하며 토론합니다."
  },
  {
    badge: "매주 1회 · 글쓰기",
    title: "우글우글",
    desc: "매주 운영진이 준비한 주제를 바탕으로 카페 등에 모여 이야기를 나누고, 시·에세이 등 나만의 글을 써서 학기 말 문집으로 엮습니다."
  },
  {
    badge: "친목 소모임",
    title: "너랑나랑 & 번개 활동",
    desc: "팀별 친목 미션(교환독서, 한강 피크닉, 맛집 탐방)을 수행하는 너랑나랑부터 개강·종강 파티, MT, 붕피(붕어방 피크닉)까지 함께합니다."
  }
];

const FAQS = [
  { q: "입부 방법이 어떻게 되나요?", a: "가입비(신규 부원 20,000원 / 기존 부원 15,000원) 입금 후 상단의 '신입부원 모집' 구글폼을 작성해 주시면 바로 가입이 완료됩니다. 학기 중 가입 시 2~3일 이내에 동아리 단톡방에 초대해 드립니다." },
  { q: "책을 많이 읽지 않거나 모든 활동에 참여하기 어려워도 괜찮나요?", a: "물론입니다! ST BOOK CLUB은 책을 많이 읽어야만 하는 동아리가 아닙니다. 모든 독서·친목 활동은 자율 참여이며, 매주 참여 조사를 통해 원하는 요일과 활동만 골라서 자유롭게 참여하실 수 있습니다." },
  { q: "모집 대상과 기간은 어떻게 되나요?", a: "서울과학기술대학교 학부 재학생, 휴학생, 대학원생이라면 전공과 학번 무관하게 상시 모집으로 언제든 가입할 수 있습니다. (단, 외국인 학생은 모집하고 있지 않습니다.)" },
  { q: "동아리방 위치와 이용 안내가 궁금해요!", a: "제1학생회관 211호에 위치해 있으며, 동아리방에 다양한 도서가 비치되어 있어 언제든 편하게 방문해 책을 읽고 쉬어가실 수 있습니다." }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const [isWriteOpen, setIsWriteOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedWorksheet, setSelectedWorksheet] = useState(null);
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

  const handleCopyContact = () => {
    navigator.clipboard?.writeText('stbookclub_');
    setCopiedContact(true);
    setTimeout(() => setCopiedContact(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F9F9F6] text-[#1D2420] font-sans selection:bg-[#FFF39A]">
      {/* 상단 내비게이션 */}
      <header className="sticky top-0 z-30 bg-[#12533C] text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('about')}>
            <img 
              src="/logo.png" 
              alt="ST BOOK CLUB 로고" 
              onError={(e) => { e.target.style.display = 'none'; }}
              className="w-10 h-10 rounded-xl object-cover border border-[#FFF39A]/40 bg-[#12533C]"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-[#FFF39A]">ST BOOK CLUB</span>
              </div>
              <span className="hidden sm:block text-[11px] text-white/80">서울과학기술대학교 유일 중앙 독서동아리</span>
            </div>
          </div>

          <nav className="flex items-center gap-1 sm:gap-2">
            {[
              { id: 'about', label: '동아리 소개' },
              { id: 'books', label: '정기독서 아카이브' },
              { id: 'reviews', label: '자유 책장', badge: reviews.length },
              { id: 'faq', label: '모집·Q&A' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === tab.id 
                    ? 'bg-[#FFF39A] text-[#12533C] shadow-sm' 
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {tab.label}
                {tab.badge !== undefined && (
                  <span className={`text-xs px-1.5 py-0.2 rounded-full ${
                    activeTab === tab.id ? 'bg-[#12533C] text-[#FFF39A]' : 'bg-white/20 text-white'
                  }`}>{tab.badge}</span>
                )}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setIsApplyModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 bg-[#FFF39A] hover:bg-[#f7e87c] text-[#12533C] text-sm font-bold px-4 py-2 rounded-full shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4" />
            상시모집 신청
          </button>
        </div>
      </header>

      {/* 히어로 배너 */}
      <section className="relative overflow-hidden bg-[#12533C] text-white border-b-4 border-[#FFF39A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF39A]/15 text-[#FFF39A] border border-[#FFF39A]/30 text-xs font-bold mb-5">
              🍀 서울과학기술대학교 중앙동아리 유일 독서동아리
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-5">
              함께 읽고, 자유롭게 이야기하고,<br />
              <span className="text-[#FFF39A]">즐겁게 친해지는 곳.</span>
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-8">
              "동아리 가입은 하고 싶은데 타이밍을 놓친 것 같다" 생각하고 계셨나요? 
              ST BOOK CLUB은 <strong>상시모집</strong>으로 언제나 여러분을 환영합니다. 
              부원들의 자유로운 책 감상평도 둘러보고 인생 책을 소개해 주세요!
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="flex items-center gap-2 bg-[#FFF39A] hover:bg-[#f5e67b] text-[#12533C] font-extrabold px-6 py-3.5 rounded-xl shadow-md transition-all"
              >
                <Sparkles className="w-5 h-5" />
                2026-2학기 신입부원 가입하기
              </button>
              <button
                onClick={() => { setActiveTab('reviews'); setIsWriteOpen(true); }}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold px-6 py-3.5 rounded-xl transition-all"
              >
                <Plus className="w-5 h-5" />
                자유 책장 감상평 쓰기
              </button>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-center justify-center bg-[#0D3F2D] p-6 rounded-3xl border border-[#FFF39A]/30 shadow-xl shrink-0">
            <img 
              src="/logo.png" 
              alt="STBOOKCLUB 대표 로고" 
              onError={(e) => { e.target.style.display = 'none'; }}
              className="w-44 h-44 rounded-2xl object-cover mb-3"
            />
            <span className="text-xs font-bold tracking-widest text-[#FFF39A]">@stbookclub_</span>
          </div>
        </div>

        {/* 주요 일정 하이라이트 바 */}
        <div className="bg-[#0D3F2D] border-t border-white/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#FFF39A] text-[#12533C] font-extrabold">2026-2 1차 정기독서</span>
              <span className="font-semibold text-white">2026. 10. 02 (금) 18:30 · 다빈치관 219호</span>
            </div>
            <div className="text-[#FFF39A] font-semibold">
              📚 선정도서: 양귀자 『모순』 | 동아리방: 제1학생회관 211호
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* 탭 1: 동아리 소개 및 활동 안내 */}
        {activeTab === 'about' && (
          <div className="space-y-14">
            {/* 핵심 가치 3가지 */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#12533C]/10 text-[#12533C]">ABOUT STBC</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12533C] mb-3">ST BOOK CLUB은 자유롭습니다</h2>
              <p className="text-[#4E5953] mb-8 leading-relaxed">
                책을 많이 읽어야만 하는 동아리가 아니에요. 모든 활동에 빠짐없이 참여할 필요도 없이, 관심 있는 활동과 원하는 요일에 편하게 참여하면 됩니다.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-[#DCE3DF] shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-[#12533C] text-[#FFF39A] flex items-center justify-center mb-4 font-bold text-lg">
                    01
                  </div>
                  <h3 className="font-bold text-lg text-[#12533C] mb-2">함께 읽고 소통하는 독서 문화</h3>
                  <p className="text-sm text-[#4E5953] leading-relaxed">
                    혼자 읽고 마는 게 아쉬웠던 분들을 위해 다양한 책을 함께 읽고 서로의 생각과 감상을 자연스럽게 나누는 문화를 만들어갑니다.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#DCE3DF] shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-[#12533C] text-[#FFF39A] flex items-center justify-center mb-4 font-bold text-lg">
                    02
                  </div>
                  <h3 className="font-bold text-lg text-[#12533C] mb-2">부담 없는 지속 가능한 활동</h3>
                  <p className="text-sm text-[#4E5953] leading-relaxed">
                    매주 참여 여부를 미리 조사해 진행하므로 시험 기간이나 개인 일정에 맞춰 쉬어갈 수 있고, 초심자도 쉽게 독서 습관을 기를 수 있어요.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#DCE3DF] shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-[#12533C] text-[#FFF39A] flex items-center justify-center mb-4 font-bold text-lg">
                    03
                  </div>
                  <h3 className="font-bold text-lg text-[#12533C] mb-2">책 너머의 글쓰기와 친목</h3>
                  <p className="text-sm text-[#4E5953] leading-relaxed">
                    시·에세이 문집 발간부터 너랑나랑 팀 미션, 한강 피크닉, 붕피, MT까지 다양한 전공·학번의 부원들과 즐겁게 친해질 수 있습니다.
                  </p>
                </div>
              </div>
            </div>

            {/* 5대 주요 프로그램 */}
            <div>
              <h2 className="text-2xl font-extrabold text-[#12533C] mb-2">☘️ 주요 독서 및 친목 프로그램</h2>
              <p className="text-[#4E5953] mb-6">읽는 즐거움부터 쓰는 경험, 사람과 친해지는 시간까지 다채롭게 준비되어 있습니다.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {PROGRAMS.map((prog, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-[#DCE3DF] p-6 flex flex-col justify-between hover:border-[#12533C] transition-all shadow-xs">
                    <div>
                      <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-[#FFF39A] text-[#12533C] mb-3">
                        {prog.badge}
                      </span>
                      <h3 className="font-extrabold text-lg text-[#1D2420] mb-2">{prog.title}</h3>
                      <p className="text-sm text-[#4E5953] leading-relaxed">{prog.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 활동 사진 갤러리 */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Camera className="w-5 h-5 text-[#12533C]" />
                <h2 className="text-2xl font-extrabold text-[#12533C]">STBC 활동 스냅</h2>
              </div>
              <p className="text-[#4E5953] mb-6">붕어방 피크닉(붕피), 너랑나랑 한강 나들이, 우책소·우독서, 개강파티 등 생생한 활동 모습입니다.</p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { src: "/pic1.jpg", caption: "붕피 (붕어방 야외 독서 피크닉)" },
                  { src: "/pic2.jpg", caption: "너랑나랑 한강 피크닉 & 우책소·우독서" },
                  { src: "/pic3.jpg", caption: "신입부원과 함께하는 즐거운 개강파티" }
                ].map((photo, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-[#DCE3DF] overflow-hidden shadow-sm">
                    <div className="aspect-[3/4] bg-[#E8EFEA] overflow-hidden">
                      <img 
                        src={photo.src} 
                        alt={photo.caption}
                        onError={(e) => { e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-xs text-[#4E5953] p-4 text-center">GitHub public 폴더에 ' + photo.src + ' 이미지를 업로드하면 표시됩니다</div>'; }}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 text-sm font-bold text-[#12533C] bg-white border-t border-[#EDF2EF]">
                      🍀 {photo.caption}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 탭 2: 정기독서 아카이브 (모순 + 싯다르타 활동지/토론정리 포함) */}
        {activeTab === 'books' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-[#12533C] mb-2">정기독서 선정도서 & 발제 아카이브</h2>
              <p className="text-[#4E5953]">ST BOOK CLUB 정기독서에서 함께 읽은 도서와 실제 조별 토론 기록을 확인해 보세요.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {ARCHIVE_BOOKS.map((book) => (
                <div key={book.id} className="bg-white rounded-2xl border border-[#DCE3DF] p-6 flex flex-col sm:flex-row gap-5 shadow-sm">
                  <div className={`w-28 h-40 shrink-0 rounded-xl ${book.color} text-white p-3.5 flex flex-col justify-between shadow-md border-2 border-[#FFF39A]/50`}>
                    <span className="text-[11px] text-[#FFF39A] font-medium">{book.author}</span>
                    <span className="font-extrabold text-base leading-snug break-keep">{book.title}</span>
                  </div>
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-extrabold px-2.5 py-0.5 rounded bg-[#FFF39A] text-[#12533C]">{book.term}</span>
                        <span className="text-xs text-[#5E6B64]">{book.genre}</span>
                      </div>
                      <h3 className="font-extrabold text-xl text-[#1D2420]">{book.title}</h3>
                      <p className="text-xs font-semibold text-[#12533C] mt-0.5 mb-2.5">{book.dateInfo}</p>
                      <p className="text-sm text-[#4E5953] leading-relaxed">{book.summary}</p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#EDF2EF] flex flex-wrap items-center gap-3">
                      {book.hasWorksheet && (
                        <button
                          onClick={() => setSelectedWorksheet(book)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#12533C] text-[#FFF39A] text-xs font-bold hover:bg-[#0D3F2D] transition-all"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          실제 활동지 & 조별 토론 보기
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setNewReview({ ...newReview, bookTitle: book.title, author: book.author });
                          setActiveTab('reviews');
                          setIsWriteOpen(true);
                        }}
                        className="text-xs font-bold text-[#12533C] hover:underline flex items-center gap-1"
                      >
                        자유 책장에 감상평 남기기 <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 탭 3: 자유 책장 (실시간 게시판) */}
        {activeTab === 'reviews' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-[#12533C] mb-1">자유 책장 (부원 감상평 게시판)</h2>
                <p className="text-sm text-[#4E5953]">우책소·우독서에서 읽은 책이나 나만의 인생 책 감상평을 자유롭게 공유해 주세요.</p>
              </div>
              <button
                onClick={() => setIsWriteOpen(!isWriteOpen)}
                className="flex items-center justify-center gap-2 bg-[#12533C] hover:bg-[#0D3F2D] text-[#FFF39A] font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all"
              >
                {isWriteOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {isWriteOpen ? '작성 닫기' : '새 감상평 작성'}
              </button>
            </div>

            {isWriteOpen && (
              <form onSubmit={handleAddReview} className="bg-white rounded-2xl border-2 border-[#12533C] p-6 mb-8 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-[#EDF2EF] pb-3">
                  <h3 className="font-bold text-lg text-[#12533C]">📖 새로운 책 감상평 남기기</h3>
                  <span className="text-xs text-[#5E6B64]">* 모든 부원에게 실시간으로 공유됩니다</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1D2420] mb-1">책 제목 *</label>
                    <input
                      type="text" required placeholder="예: 모순"
                      value={newReview.bookTitle}
                      onChange={(e) => setNewReview({ ...newReview, bookTitle: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DF] bg-[#F9F9F6] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1D2420] mb-1">지은이</label>
                    <input
                      type="text" placeholder="예: 양귀자"
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DF] bg-[#F9F9F6] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1D2420] mb-1">작성자 (학번/이름) *</label>
                    <input
                      type="text" required placeholder="예: 26학번 김과기"
                      value={newReview.nickname}
                      onChange={(e) => setNewReview({ ...newReview, nickname: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DF] bg-[#F9F9F6] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1D2420] mb-1">별점</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DF] bg-[#F9F9F6] text-sm focus:outline-none focus:border-[#12533C]"
                    >
                      <option value={5}>★★★★★ (5점 - 인생 책!)</option>
                      <option value={4}>★★★★☆ (4점 - 추천해요)</option>
                      <option value={3}>★★★☆☆ (3점 - 흥미로웠어요)</option>
                      <option value={2}>★★☆☆☆ (2점 - 아쉬웠어요)</option>
                      <option value={1}>★☆☆☆☆ (1점 - 취향이 아니었어요)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1D2420] mb-1">삭제용 비밀번호</label>
                    <input
                      type="password" placeholder="숫자 4자리 (기본 1234)"
                      value={newReview.password}
                      onChange={(e) => setNewReview({ ...newReview, password: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DF] bg-[#F9F9F6] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1D2420] mb-1">인상 깊었던 문장 (선택)</label>
                  <input
                    type="text" placeholder="책 속에서 밑줄 긋고 싶었던 문장을 적어주세요."
                    value={newReview.quote}
                    onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DF] bg-[#F9F9F6] text-sm focus:outline-none focus:border-[#12533C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1D2420] mb-1">자유 감상평 *</label>
                  <textarea
                    rows={4} required placeholder="책을 읽으며 느낀 점, STBC 부원들에게 추천하고 싶은 이유를 자유롭게 적어주세요."
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3DF] bg-[#F9F9F6] text-sm focus:outline-none focus:border-[#12533C]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setIsWriteOpen(false)} className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#5E6B64] hover:bg-[#EDF2EF]">취소</button>
                  <button type="submit" disabled={submitting} className="px-6 py-2.5 rounded-xl text-sm font-bold bg-[#12533C] hover:bg-[#0D3F2D] text-[#FFF39A] shadow-sm disabled:opacity-50">
                    {submitting ? '등록 중...' : '감상평 등록하기'}
                  </button>
                </div>
              </form>
            )}

            <div className="relative mb-6">
              <Search className="w-4 h-4 text-[#5E6B64] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text" placeholder="책 제목, 지은이, 작성자 또는 내용으로 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#DCE3DF] text-sm focus:outline-none focus:border-[#12533C]"
              />
            </div>

            {loading ? (
              <div className="text-center py-16 text-[#5E6B64] flex flex-col items-center gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#12533C]" />
                <span>자유 책장에서 감상평을 불러오는 중입니다...</span>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredReviews.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-2xl border border-[#DCE3DF] text-[#5E6B64]">
                    아직 등록된 감상평이 없거나 검색 결과가 없습니다. 첫 번째 감상평을 남겨보세요!
                  </div>
                ) : (
                  filteredReviews.map((review) => {
                    const isExpanded = expandedReviewId === review.id;
                    const commentsList = review.comments || [];
                    return (
                      <article key={review.id} className="bg-white rounded-2xl border border-[#DCE3DF] p-6 shadow-sm transition-all">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-extrabold text-lg text-[#1D2420]">{review.book_title}</h3>
                              <span className="text-sm text-[#5E6B64]">| {review.author}</span>
                            </div>
                            <div className="flex items-center gap-1 mt-1 text-amber-500">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-[#5E6B64]">
                            <span className="font-bold text-[#12533C] bg-[#FFF39A] px-2.5 py-1 rounded-md">{review.nickname}</span>
                            <span>{new Date(review.created_at).toLocaleDateString('ko-KR')}</span>
                            <button onClick={() => handleDeleteReview(review)} title="삭제" className="text-stone-400 hover:text-red-500 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {review.quote && (
                          <blockquote className="my-3 px-4 py-3 rounded-xl bg-[#F4F8F6] border-l-4 border-[#12533C] text-sm italic text-[#2B3630] flex gap-2">
                            <Quote className="w-4 h-4 text-[#12533C] shrink-0 mt-0.5" />
                            <span>{review.quote}</span>
                          </blockquote>
                        )}

                        <p className="text-[#1D2420] text-sm sm:text-base leading-relaxed whitespace-pre-line mt-3">{review.content}</p>

                        <div className="flex items-center gap-4 mt-5 pt-4 border-t border-[#EDF2EF]">
                          <button
                            onClick={() => handleLike(review)}
                            className="flex items-center gap-1.5 text-xs font-bold text-[#4E5953] hover:text-rose-600 transition-colors"
                          >
                            <Heart className={`w-4 h-4 ${review.likes > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
                            공감 {review.likes || 0}
                          </button>
                          <button
                            onClick={() => setExpandedReviewId(isExpanded ? null : review.id)}
                            className="flex items-center gap-1.5 text-xs font-bold text-[#4E5953] hover:text-[#12533C] transition-colors"
                          >
                            <MessageSquare className="w-4 h-4" />
                            댓글 {commentsList.length}개
                          </button>
                        </div>

                        {(isExpanded || commentsList.length > 0) && (
                          <div className="mt-4 bg-[#F9F9F6] rounded-xl p-4 space-y-3 border border-[#EDF2EF]">
                            {commentsList.map((c) => (
                              <div key={c.id} className="text-sm flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 border-b border-[#E3EAE6] last:border-0 pb-2 last:pb-0">
                                <span className="font-bold text-xs text-[#12533C] shrink-0">{c.nickname}</span>
                                <span className="text-[#2B3630] flex-1">{c.content}</span>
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
                                className="sm:w-28 px-3 py-2 rounded-lg border border-[#DCE3DF] bg-white text-xs focus:outline-none"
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
                                  className="flex-1 px-3 py-2 rounded-lg border border-[#DCE3DF] bg-white text-xs focus:outline-none"
                                />
                                <button
                                  onClick={() => handleAddComment(review.id)}
                                  className="px-3.5 py-2 rounded-lg bg-[#12533C] text-[#FFF39A] text-xs font-bold hover:bg-[#0D3F2D] flex items-center gap-1"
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

        {/* 탭 4: 모집 안내 및 FAQ */}
        {activeTab === 'faq' && (
          <div className="max-w-3xl mx-auto space-y-10">
            <div className="bg-[#12533C] text-white rounded-3xl p-7 sm:p-9 shadow-md border-2 border-[#FFF39A]">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFF39A] text-[#12533C] text-xs font-extrabold mb-3">
                🍀 2026-2학기 상시모집 중
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">ST BOOK CLUB 신입부원 모집 안내</h2>
              <p className="text-white/85 text-sm leading-relaxed mb-6">
                서울과학기술대학교 재학생·휴학생·대학원생 누구나 가입 후 즉시 자유롭게 활동에 참여하실 수 있습니다.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm bg-[#0D3F2D] p-5 rounded-2xl border border-white/10 mb-6">
                <div><strong>• 가입비:</strong> 신규 부원 20,000원 / 기존 부원 15,000원</div>
                <div><strong>• 동아리방:</strong> 제1학생회관 211호</div>
                <div><strong>• 회장 문의:</strong> 유재원 (010-3451-1502)</div>
                <div><strong>• 인스타그램:</strong> @stbookclub_</div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://buly.kr/Ga08yjV" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#FFF39A] text-[#12533C] font-extrabold text-sm hover:bg-[#f5e67b] transition-all"
                >
                  신규신청 구글폼 바로가기 <ExternalLink className="w-4 h-4" />
                </a>
                <a 
                  href="https://open.kakao.com/o/skLwrYIi" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white/15 text-white font-bold text-sm hover:bg-white/25 transition-all"
                >
                  카카오톡 오픈채팅 문의 <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <HelpCircle className="w-6 h-6 text-[#12533C]" />
                <h3 className="text-2xl font-extrabold text-[#12533C]">자주 묻는 질문 (Q&A)</h3>
              </div>
              <div className="space-y-3 mt-5">
                {FAQS.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-[#DCE3DF] overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between font-bold text-[#1D2420] hover:bg-[#F4F8F6] transition-colors"
                    >
                      <span>Q. {item.q}</span>
                      {openFaq === idx ? <ChevronUp className="w-5 h-5 text-[#12533C]" /> : <ChevronDown className="w-5 h-5 text-[#5E6B64]" />}
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-5 pt-1 text-sm text-[#4E5953] leading-relaxed border-t border-[#EDF2EF]">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 푸터 */}
      <footer className="bg-[#12533C] text-white mt-16 py-10 border-t-4 border-[#FFF39A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[#FFF39A]">🍀 ST BOOK CLUB</span>
            <span className="text-white/80">| 서울과학기술대학교 중앙 독서동아리</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/90">
            <span>제1학생회관 211호</span>
            <a href="https://buly.kr/1cByw3t" target="_blank" rel="noreferrer" className="text-[#FFF39A] font-bold hover:underline">
              Instagram @stbookclub_
            </a>
          </div>
        </div>
      </footer>

      {/* 신입부원 모집 모달 */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border-2 border-[#12533C] relative">
            <button onClick={() => setIsApplyModalOpen(false)} className="absolute right-5 top-5 text-stone-400 hover:text-stone-700">
              <X className="w-5 h-5" />
            </button>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#12533C] text-[#FFF39A] text-xs font-extrabold mb-4">
              🍀 상시모집 안내
            </div>
            <h3 className="text-xl font-extrabold text-[#12533C] mb-2">ST BOOK CLUB 신입부원 가입</h3>
            <p className="text-sm text-[#4E5953] leading-relaxed mb-4">
              서울과기대 재학생·휴학생·대학원생 누구나! 회비 입부 후 구글폼을 작성하시면 즉시 활동에 참여하실 수 있습니다.
            </p>
            <div className="bg-[#F4F8F6] rounded-2xl p-4 space-y-2 text-xs text-[#1D2420] mb-5 border border-[#DCE3DF]">
              <div><strong>• 가입비:</strong> 신규 부원 20,000원 / 기존 부원 15,000원</div>
              <div><strong>• 동아리방:</strong> 제1학생회관 211호</div>
              <div><strong>• 회장 연락처:</strong> 유재원 (010-3451-1502)</div>
              <div className="flex items-center justify-between pt-1">
                <span><strong>• 인스타그램:</strong> @stbookclub_</span>
                <button
                  onClick={handleCopyContact}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-[#DCE3DF] font-bold text-[#12533C] hover:bg-[#FFF39A]"
                >
                  {copiedContact ? <><CheckCircle2 className="w-3.5 h-3.5" /> 복사됨</> : '아이디 복사'}
                </button>
              </div>
            </div>
            <div className="space-y-2.5">
              <a
                href="https://buly.kr/Ga08yjV" target="_blank" rel="noreferrer"
                className="w-full py-3 rounded-xl bg-[#12533C] hover:bg-[#0D3F2D] text-[#FFF39A] font-extrabold text-sm flex items-center justify-center gap-1.5 transition-all"
              >
                2026-2 신규신청 구글폼 작성하기 <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://open.kakao.com/o/skLwrYIi" target="_blank" rel="noreferrer"
                className="w-full py-3 rounded-xl bg-[#FFF39A] hover:bg-[#f5e67b] text-[#12533C] font-extrabold text-sm flex items-center justify-center gap-1.5 transition-all"
              >
                카카오톡 오픈채팅방 문의하기 <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 싯다르타 활동지 및 조별 토론 정리 모달 */}
      {selectedWorksheet && selectedWorksheet.worksheetDetails && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border-2 border-[#12533C] relative my-8 max-h-[85vh] overflow-y-auto">
            <button onClick={() => setSelectedWorksheet(null)} className="absolute right-5 top-5 text-stone-400 hover:text-stone-700">
              <X className="w-6 h-6" />
            </button>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF39A] text-[#12533C] text-xs font-extrabold mb-3">
              정기독서 활동지 & 토론 아카이브
            </span>
            <h3 className="text-2xl font-extrabold text-[#12533C] mb-1">
              『{selectedWorksheet.title}』 ({selectedWorksheet.author})
            </h3>
            <p className="text-xs text-[#5E6B64] mb-5">ST BOOK CLUB 실제 정기독서 발제 질문 및 조별 토론 기록</p>

            <blockquote className="p-4 rounded-xl bg-[#F4F8F6] border-l-4 border-[#12533C] text-sm italic text-[#1D2420] mb-6">
              "{selectedWorksheet.worksheetDetails.quote}"
            </blockquote>

            <div className="mb-6">
              <h4 className="font-extrabold text-base text-[#12533C] mb-3">📌 활동지 핵심 토론 질문</h4>
              <ul className="space-y-2 text-sm text-[#2B3630] bg-[#F9F9F6] p-4 rounded-2xl border border-[#DCE3DF]">
                {selectedWorksheet.worksheetDetails.questions.map((q, i) => (
                  <li key={i} className="leading-relaxed">• {q}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-extrabold text-base text-[#12533C]">💬 조별 토론 정리 요약</h4>
              {selectedWorksheet.worksheetDetails.discussionHighlights.map((group, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-[#DCE3DF] bg-white">
                  <div className="inline-block px-2.5 py-0.5 rounded bg-[#12533C] text-[#FFF39A] text-xs font-bold mb-2">
                    {group.group}
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#4E5953]">
                    {group.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">- {pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
