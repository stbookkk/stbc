import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  BookOpen, MessageSquare, Sparkles, Calendar, MapPin,
  Heart, Star, Plus, Search, HelpCircle,
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  Send, Trash2, CheckCircle2, Bookmark, Quote,
  ArrowRight, ArrowLeft, X, Loader2, Lock, Unlock,
  Camera, FileText, Upload, Edit3, ExternalLink, Download
} from 'lucide-react';

// Supabase 연결
const supabaseUrl = "https://dlxyvgjvpahujjeypfrt.supabase.co";
const supabaseKey = "sb_publishable_2u4XtCZHGMUqDJGI9cs0RQ_x6hYAqTi";
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

// 관리자 비밀번호
const ADMIN_PASSWORD = 'mnbpou33!';

// 8개 활동 트랙 기본 정보
const ACTIVITIES = [
  {
    id: 'regular',
    badge: '학기당 2회 · 지정 도서',
    title: '정기독서',
    desc: '부원 투표로 정한 책을 함께 읽고 조별로 모여 이야기를 나눕니다. 딱딱한 공통 활동지 대신 1시간 동안 자유롭게 토론한 뒤, 조별 핵심 쟁점이나 그림일기를 정리해 공유합니다.',
    schedule: '중간·기말 3주 전 금요일',
    place: '강의실 · 스터디룸'
  },
  {
    id: 'mini-regular',
    badge: '격주 월요일 · 테마 소모임',
    title: '미니 정기독서',
    desc: '정기독서 2회만으로는 아쉬운 분들을 위해 새로 만든 소규모 토론입니다. 한 학기 동안 이어지는 공통 테마나 작가를 따라가며 4~5명 단위로 밀도 있게 대화합니다.',
    schedule: '월요일 (우글우글과 격주)',
    place: '스터디룸 · 근처 카페'
  },
  {
    id: 'udokseo',
    badge: '주 2회 · 단편소설 병행',
    title: '우독서',
    desc: '요일마다 서로 다른 단편소설을 선정해 읽고 감상을 나눕니다. 장편 도서의 부담을 줄이고, 편안한 카페 분위기에서 가볍고 꾸준하게 독서 습관을 이어갑니다.',
    schedule: '주 2회 (요일별 다른 책)',
    place: '학교 근처 카페'
  },
  {
    id: 'uchaekso',
    badge: '주 1회 · 자유 도서',
    title: '우책소',
    desc: '각자 읽고 있는 책을 가져와 인상 깊었던 구절이나 추천 이유를 소개합니다. 아직 다 읽지 못했거나 다음에 읽을 책을 추천받고 싶을 때도 편하게 들를 수 있습니다.',
    schedule: '주 1회 진행',
    place: '학교 근처 카페'
  },
  {
    id: 'silent',
    badge: '주 1회 · 집중 독서',
    title: '사일런트 북클럽',
    desc: '혼자서는 자꾸 미루게 되는 독서를 위해 마련한 오직 책만 읽는 시간입니다. 평소엔 학교 근처 카페에서 모이고, 가끔은 독립서점이나 이색 공간으로 함께 나갑니다.',
    schedule: '매주 금요일 (약 2시간)',
    place: '카페 · 독립서점 · 만화카페'
  },
  {
    id: 'ugeul',
    badge: '격주 월요일 · 글쓰기 & 문집',
    title: '우글우글',
    desc: '운영진이 준비한 질문지를 바탕으로 대화를 나누고, 각자의 시선으로 시나 짧은 글을 씁니다. 학기 동안 모인 글들은 한 권의 ST BOOK CLUB 문집으로 엮어냅니다.',
    schedule: '월요일 (미니정독과 격주)',
    place: '카페 · 온라인 병행'
  },
  {
    id: 'deep-project',
    badge: '한 학기 · 심화 탐구',
    title: '심화 독서 프로젝트',
    desc: '벽돌책이나 특정 작가·문학권을 한 학기 동안 깊이 파고드는 팀 프로젝트입니다. 학기 말에는 참여 팀끼리 독서 PT 발표회를 열고 교내 북뿜뿜 대회와도 연계합니다.',
    schedule: '동박 후 모집 · 한 학기 진행',
    place: '팀별 자율 운영'
  },
  {
    id: 'social',
    badge: '친목 · 번개 · 행사',
    title: '너랑나랑 & 번개',
    desc: '신입 부원 우선 배정으로 꾸려지는 소규모 친목 팀 너랑나랑(보드게임카페 등 콘텐츠 미션)부터 개강총회·개강파티, MT, 북카페 점심 번개, 주말 전시 나들이까지 함께합니다.',
    schedule: '상시 · 평일 점심 / 주말',
    place: '교내외 자율'
  }
];

const FAQS = [
  { q: '책을 많이 안 읽어본 사람도 가입할 수 있나요?', a: '물론입니다! ST BOOK CLUB은 다독보다 함께 읽고 이야기하는 즐거움을 중요하게 생각합니다. 발제문 부담 없이 편하게 생각만 나눠주셔도 충분해요.' },
  { q: '정기 모임과 주간 활동은 모두 필참인가요?', a: '아니요! 원하는 요일과 활동(정기독서, 우독서, 우책소, 사일런트 북클럽, 우글우글 등)만 골라 자유롭게 참여할 수 있습니다.' },
  { q: '동아리방 위치와 도서 대여는 어떻게 이용하나요?', a: '제1학생회관 211호 동아리방에서 동아리 보유 도서를 자유롭게 대여할 수 있으며, 공강 시간 휴식 공간으로도 열려 있습니다.' },
  { q: '가입비와 지원 방법이 궁금합니다.', a: '가입비는 신규 20,000원 / 기존 부원 15,000원이며, 전액 활동비·다과·문집 제작에 사용됩니다. 상단 "상시모집 안내" 버튼을 통해 바로 지원하실 수 있습니다.' }
];

// 폴라로이드 4장 기본 데이터
const DEFAULT_HERO = [
  { slot: 1, image_url: '/pic1.jpg', caption: '주간 독서활동' },
  { slot: 2, image_url: '/pic2.jpg', caption: '정기독서 토론' },
  { slot: 3, image_url: '/pic3.jpg', caption: 'stbc 붕피 나들이' },
  { slot: 4, image_url: '', caption: '함께 머무는 시간' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [isAdmin, setIsAdmin] = useState(false);

  // 데이터 상태
  const [heroPhotos, setHeroPhotos] = useState(DEFAULT_HERO);
  const [activityPhotos, setActivityPhotos] = useState([]);
  const [books, setBooks] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // 표지 폴라로이드 관리자 편집 모달
  const [editingHeroSlot, setEditingHeroSlot] = useState(null);
  const [heroCaptionInput, setHeroCaptionInput] = useState('');
  const [uploadingMedia, setUploadingMedia] = useState(false);

  // 활동 카드 인스타그램 피드 모달
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [newFeedCaption, setNewFeedCaption] = useState('');
  const [editingFeedCaption, setEditingFeedCaption] = useState(false);
  const [feedCaptionDraft, setFeedCaptionDraft] = useState('');

  // 함께 읽은 책 추가/수정 모달 & 노션 상세 페이지
  const [selectedBookDetail, setSelectedBookDetail] = useState(null);
  const [isBookFormOpen, setIsBookFormOpen] = useState(false);
  const [editingBookId, setEditingBookId] = useState(null);
  const [bookForm, setBookForm] = useState({
    title: '', author: '', term: '정기도서 선정작', summary: '', cover_url: '', color: 'bg-[#12533C]'
  });

  // 노션 페이지 편집 상태
  const [isEditingNotion, setIsEditingNotion] = useState(false);
  const [notionDraft, setNotionDraft] = useState({
    notion_date: '', notion_place: '', notion_content: '', pdf_url: '', pdf_name: ''
  });

  // STBC의 책장(감상평) 상태
  const [searchQuery, setSearchQuery] = useState('');
  const [isWriteOpen, setIsWriteOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [newReview, setNewReview] = useState({
    bookTitle: '', author: '', nickname: '', rating: 5, quote: '', content: '', password: ''
  });
  const [commentInputs, setCommentInputs] = useState({});
  const [expandedReviewId, setExpandedReviewId] = useState(null);

  // 기타 UI 상태
  const [openFaq, setOpenFaq] = useState(0);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [copiedContact, setCopiedContact] = useState(false);

  const heroFileRef = useRef(null);
  const feedFileRef = useRef(null);
  const bookCoverFileRef = useRef(null);
  const notionPdfFileRef = useRef(null);

  // 전체 데이터 불러오기
  const fetchAllData = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);

    const [heroRes, actRes, booksRes, revRes] = await Promise.all([
      supabase.from('hero_photos').select('*').order('slot', { ascending: true }),
      supabase.from('activity_photos').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
      supabase.from('books').select('*').order('id', { ascending: true }),
      supabase.from('reviews').select('*, comments(*)').order('created_at', { ascending: false })
    ]);

    if (heroRes.data && heroRes.data.length > 0) {
      const merged = [1, 2, 3, 4].map(slotNum => {
        const found = heroRes.data.find(item => item.slot === slotNum);
        return found || DEFAULT_HERO[slotNum - 1];
      });
      setHeroPhotos(merged);
    }
    if (actRes.data) setActivityPhotos(actRes.data);
    if (booksRes.data) setBooks(booksRes.data);
    if (revRes.data) setReviews(revRes.data);

    setLoading(false);
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // 키보드 좌우 화살표로 인스타 피드 슬라이드 이동
  useEffect(() => {
    if (!selectedActivity) return;
    const currentPhotos = activityPhotos.filter(p => p.activity_id === selectedActivity.id);
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' && currentPhotos.length > 1) {
        setSlideIndex((prev) => (prev + 1) % currentPhotos.length);
        setEditingFeedCaption(false);
      } else if (e.key === 'ArrowLeft' && currentPhotos.length > 1) {
        setSlideIndex((prev) => (prev - 1 + currentPhotos.length) % currentPhotos.length);
        setEditingFeedCaption(false);
      } else if (e.key === 'Escape') {
        setSelectedActivity(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedActivity, activityPhotos]);

  // Supabase Storage 공용 업로드 함수
  const uploadFileToStorage = async (file, folder) => {
    if (!supabase || !file) return null;
    const ext = file.name.split('.').pop();
    const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from('stbc-media').upload(fileName, file);
    if (error) {
      alert('파일 업로드 실패: ' + error.message);
      return null;
    }
    const { data } = supabase.storage.from('stbc-media').getPublicUrl(fileName);
    return data.publicUrl;
  };

  // 관리자 모드 토글
  const handleToggleAdmin = () => {
    if (isAdmin) {
      setIsAdmin(false);
      return;
    }
    const pw = window.prompt('관리자 비밀번호를 입력하세요:');
    if (pw === ADMIN_PASSWORD) {
      setIsAdmin(true);
    } else if (pw !== null) {
      alert('비밀번호가 올바르지 않습니다.');
    }
  };

  // 1. 표지 폴라로이드 사진 4칸 업로드 & 손글씨 캡션 저장
  const handleHeroPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !editingHeroSlot) return;
    setUploadingMedia(true);
    const url = await uploadFileToStorage(file, 'hero');
    if (url) {
      await supabase.from('hero_photos').upsert({
        slot: editingHeroSlot.slot,
        image_url: url,
        caption: heroCaptionInput
      });
      await fetchAllData();
      setEditingHeroSlot({ ...editingHeroSlot, image_url: url });
    }
    setUploadingMedia(false);
  };

  const handleSaveHeroCaption = async () => {
    if (!editingHeroSlot) return;
    await supabase.from('hero_photos').upsert({
      slot: editingHeroSlot.slot,
      image_url: editingHeroSlot.image_url,
      caption: heroCaptionInput
    });
    await fetchAllData();
    setEditingHeroSlot(null);
  };

  // 2. 활동 카드 인스타그램 피드 사진 추가 / 설명 수정 / 삭제
  const handleAddFeedPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !selectedActivity) return;
    setUploadingMedia(true);
    const url = await uploadFileToStorage(file, `activities/${selectedActivity.id}`);
    if (url) {
      const currentPhotos = activityPhotos.filter(p => p.activity_id === selectedActivity.id);
      const { error } = await supabase.from('activity_photos').insert([{
        activity_id: selectedActivity.id,
        image_url: url,
        caption: newFeedCaption.trim() || `${selectedActivity.title} 활동 기록`,
        sort_order: currentPhotos.length
      }]);
      if (!error) {
        setNewFeedCaption('');
        await fetchAllData();
        setSlideIndex(currentPhotos.length);
      }
    }
    setUploadingMedia(false);
    if (feedFileRef.current) feedFileRef.current.value = '';
  };

  const handleUpdateFeedCaption = async (photoId) => {
    await supabase.from('activity_photos').update({ caption: feedCaptionDraft }).eq('id', photoId);
    await fetchAllData();
    setEditingFeedCaption(false);
  };

  const handleDeleteFeedPhoto = async (photoId, totalCount) => {
    if (!window.confirm('이 사진을 활동 피드에서 삭제할까요?')) return;
    await supabase.from('activity_photos').delete().eq('id', photoId);
    await fetchAllData();
    setSlideIndex((prev) => Math.max(0, Math.min(prev, totalCount - 2)));
  };

  // 3. 함께 읽은 책 추가 / 수정 / 삭제
  const openCreateBookModal = () => {
    setEditingBookId(null);
    setBookForm({ title: '', author: '', term: '정기도서 선정작', summary: '', cover_url: '', color: 'bg-[#12533C]' });
    setIsBookFormOpen(true);
  };

  const openEditBookModal = (book) => {
    setEditingBookId(book.id);
    setBookForm({
      title: book.title,
      author: book.author,
      term: book.term,
      summary: book.summary || '',
      cover_url: book.cover_url || '',
      color: book.color || 'bg-[#12533C]'
    });
    setIsBookFormOpen(true);
  };

  const handleBookCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    const url = await uploadFileToStorage(file, 'book-covers');
    if (url) setBookForm({ ...bookForm, cover_url: url });
    setUploadingMedia(false);
  };

  const handleSaveBook = async (e) => {
    e.preventDefault();
    if (!bookForm.title.trim() || !bookForm.author.trim() || !supabase) return;
    setSubmitting(true);

    if (editingBookId) {
      await supabase.from('books').update({
        title: bookForm.title,
        author: bookForm.author,
        term: bookForm.term,
        summary: bookForm.summary,
        cover_url: bookForm.cover_url,
        color: bookForm.color
      }).eq('id', editingBookId);
    } else {
      await supabase.from('books').insert([{
        title: bookForm.title,
        author: bookForm.author,
        term: bookForm.term,
        summary: bookForm.summary,
        cover_url: bookForm.cover_url,
        color: bookForm.color,
        notion_date: '2026-2학기 활동',
        notion_place: '제1학생회관 211호 · 카페',
        notion_content: '활동 발제문과 토론 내용을 이곳에 기록해 주세요.'
      }]);
    }

    await fetchAllData();
    setIsBookFormOpen(false);
    setSubmitting(false);
  };

  const handleDeleteBook = async (bookId) => {
    if (!window.confirm('이 도서와 연결된 활동 기록을 모두 삭제할까요?')) return;
    await supabase.from('books').delete().eq('id', bookId);
    if (selectedBookDetail?.id === bookId) setSelectedBookDetail(null);
    await fetchAllData();
  };

  // 4. 노션 스타일 '활동 들여다보기' 페이지 편집 & PDF 업로드
  const openNotionDetail = (book) => {
    setSelectedBookDetail(book);
    setIsEditingNotion(false);
    setNotionDraft({
      notion_date: book.notion_date || '',
      notion_place: book.notion_place || '',
      notion_content: book.notion_content || '',
      pdf_url: book.pdf_url || '',
      pdf_name: book.pdf_name || ''
    });
  };

  const handleNotionPdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    const url = await uploadFileToStorage(file, 'notion-pdfs');
    if (url) {
      setNotionDraft({ ...notionDraft, pdf_url: url, pdf_name: file.name });
    }
    setUploadingMedia(false);
  };

  const handleSaveNotionDetail = async () => {
    if (!selectedBookDetail || !supabase) return;
    setSubmitting(true);
    const { data, error } = await supabase
      .from('books')
      .update({
        notion_date: notionDraft.notion_date,
        notion_place: notionDraft.notion_place,
        notion_content: notionDraft.notion_content,
        pdf_url: notionDraft.pdf_url,
        pdf_name: notionDraft.pdf_name
      })
      .eq('id', selectedBookDetail.id)
      .select()
      .single();

    if (!error && data) {
      setSelectedBookDetail(data);
      await fetchAllData();
      setIsEditingNotion(false);
    }
    setSubmitting(false);
  };

  // 5. STBC의 책장(감상평) CRUD — 관리자는 비밀번호 없이 즉시 삭제 가능
  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newReview.bookTitle.trim() || !newReview.content.trim() || !newReview.nickname.trim() || !supabase) return;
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
      await fetchAllData();
      setNewReview({ bookTitle: '', author: '', nickname: '', rating: 5, quote: '', content: '', password: '' });
      setIsWriteOpen(false);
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
    if (isAdmin) {
      if (!window.confirm(`[관리자 권한] "${review.book_title}" 감상평을 바로 삭제할까요?`)) return;
      await supabase.from('reviews').delete().eq('id', review.id);
      setReviews(reviews.filter(r => r.id !== review.id));
      return;
    }

    const inputPw = window.prompt('작성 시 설정한 비밀번호를 입력하세요:');
    if (inputPw === null) return;
    if (inputPw === review.password || inputPw === ADMIN_PASSWORD) {
      await supabase.from('reviews').delete().eq('id', review.id);
      setReviews(reviews.filter(r => r.id !== review.id));
    } else {
      alert('비밀번호가 일치하지 않습니다.');
    }
  };

  // 댓글 작성 & 삭제 (관리자 즉시 삭제 + 작성자 비밀번호 삭제)
  const handleAddComment = async (reviewId) => {
    const input = commentInputs[reviewId];
    if (!input || !input.text?.trim() || !supabase) return;
    const { error } = await supabase.from('comments').insert([{
      review_id: reviewId,
      nickname: input.nickname?.trim() || '익명 부원',
      content: input.text.trim(),
      password: input.password?.trim() || '1234'
    }]);
    if (!error) {
      await fetchAllData();
      setCommentInputs({ ...commentInputs, [reviewId]: { nickname: '', password: '', text: '' } });
    }
  };

  const handleDeleteComment = async (comment) => {
    if (!supabase) return;
    if (isAdmin) {
      if (!window.confirm('[관리자 권한] 이 댓글을 바로 삭제할까요?')) return;
      await supabase.from('comments').delete().eq('id', comment.id);
      await fetchAllData();
      return;
    }

    const inputPw = window.prompt('댓글 작성 시 입력한 비밀번호를 입력하세요:');
    if (inputPw === null) return;
    if (inputPw === (comment.password || '1234') || inputPw === ADMIN_PASSWORD) {
      await supabase.from('comments').delete().eq('id', comment.id);
      await fetchAllData();
    } else {
      alert('비밀번호가 일치하지 않습니다.');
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

  const getHeroSlot = (slotNum) => heroPhotos.find(p => p.slot === slotNum) || DEFAULT_HERO[slotNum - 1];

  // 폴라로이드 4장 자유 배치 스타일 (기울기, 위치, 차라라락 딜레이)
  const polaroidConfigs = [
    {
      slot: 1,
      wrapperClass: 'col-span-6 sm:col-span-6 -rotate-3 hover:rotate-0 z-10',
      imgHeight: 'h-36 sm:h-44',
      delay: '0.2s'
    },
    {
      slot: 2,
      wrapperClass: 'col-span-6 sm:col-span-6 rotate-3 translate-y-3 hover:rotate-0 z-20',
      imgHeight: 'h-36 sm:h-44',
      delay: '0.4s'
    },
    {
      slot: 3,
      wrapperClass: 'col-span-6 sm:col-span-6 rotate-2 -translate-y-1 hover:rotate-0 z-20',
      imgHeight: 'h-36 sm:h-44',
      delay: '0.6s'
    },
    {
      slot: 4,
      wrapperClass: 'col-span-6 sm:col-span-6 -rotate-2 translate-y-2 hover:rotate-0 z-10',
      imgHeight: 'h-36 sm:h-44',
      delay: '0.8s'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F6E9E3] text-[#1D2420] font-sans selection:bg-[#E3AD97]">
      {/* 나눔손글씨 폰트 & PPT 슬라이드 / 폴라로이드 차라라락 애니메이션 CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&display=swap');

        .font-handwriting {
          font-family: 'Nanum Pen Script', cursive, sans-serif;
        }

        @keyframes slideInFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-64px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInFromRight {
          0% {
            opacity: 0;
            transform: translateX(64px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes polaroidDeal {
          0% {
            opacity: 0;
            transform: translateY(-40px) scale(0.82) rotate(12deg);
          }
          70% {
            opacity: 1;
            transform: translateY(4px) scale(1.03);
          }
          100% {
            opacity: 1;
          }
        }

        .anim-slide-left-1 {
          opacity: 0;
          animation: slideInFromLeft 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.15s forwards;
        }
        .anim-slide-right-2 {
          opacity: 0;
          animation: slideInFromRight 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.95s forwards;
        }
        .anim-slide-left-3 {
          opacity: 0;
          animation: slideInFromLeft 0.75s cubic-bezier(0.22, 1, 0.36, 1) 1.75s forwards;
        }
        .anim-polaroid {
          opacity: 0;
          animation: polaroidDeal 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* 상단 내비게이션 헤더 */}
      <header className="sticky top-0 z-30 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E3AD97]/50 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => { setActiveTab('about'); setSelectedBookDetail(null); }}
          >
            <img
              src="/logo.png"
              alt="ST BOOK CLUB 로고"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
              className="w-9 h-9 rounded-full object-cover shadow-xs border border-[#12533C]/15 bg-[#12533C]"
            />
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#12533C]">ST BOOK CLUB</span>
              <span className="hidden lg:inline-block ml-2 text-xs font-medium text-[#6C736E]">서울과학기술대학교 중앙 독서동아리</span>
            </div>
          </div>

          <nav className="flex items-center gap-1 sm:gap-2">
            {[
              { id: 'about', label: '동아리 소개' },
              { id: 'books', label: '함께 읽은 책' },
              { id: 'reviews', label: 'STBC의 책장', badge: reviews.length },
              { id: 'faq', label: '안내 · 규정' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSelectedBookDetail(null); }}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === tab.id
                    ? 'bg-[#12533C] text-white shadow-sm'
                    : 'text-[#4F5852] hover:bg-[#F3E2DA]'
                }`}
              >
                {tab.label}
                {tab.badge !== undefined && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-[#E3AD97]/40 text-[#3B2A22]'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setIsApplyModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 bg-[#E3AD97] hover:bg-[#D99B82] text-[#2A1D17] text-sm font-bold px-4 py-2 rounded-full shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4" />
            상시모집 안내
          </button>
        </div>
      </header>

      {/* 관리자 모드 상태 배너 */}
      {isAdmin && (
        <div className="bg-[#E3AD97] text-[#1D2420] border-b border-[#D1957D] px-4 py-2 text-xs font-bold flex items-center justify-center gap-3">
          <span className="flex items-center gap-1"><Unlock className="w-3.5 h-3.5 text-[#12533C]" /> 관리자 모드 활성화됨</span>
          <span className="font-normal text-[#2D2420]">폴라로이드 4장 교체, 활동 피드 업로드, 도서 추가, 노션 편집 및 감상평·댓글 즉시 삭제가 가능합니다.</span>
          <button onClick={() => setIsAdmin(false)} className="underline ml-2 text-[#12533C]">종료</button>
        </div>
      )}

      {/* 히어로(표지) 섹션: '동아리 소개' 탭에서만 표시 */}
      {activeTab === 'about' && (
        <section className="bg-[#12533C] text-white border-b border-[#0D3E2D] overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* 좌측: PPT 슬라이드 순차 등장 애니메이션 타이틀 & 버튼 */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#E5E7EB] text-xs font-semibold mb-6">
                  <BookOpen className="w-3.5 h-3.5 text-[#E3AD97]" />
                  서울과학기술대학교 유일 중앙 독서동아리
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.35] sm:leading-[1.38] mb-6">
                  <span className="block anim-slide-left-1">각자의 속도로 읽고,</span>
                  <span className="block text-[#E3AD97] mt-1 anim-slide-right-2">함께 머물며 이야기하는</span>
                  <span className="block mt-1 anim-slide-left-3">ST BOOK CLUB</span>
                </h1>

                <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-8 max-w-xl">
                  혼자서는 미루게 되는 독서를 함께 이어가고, 다정한 대화를 통해 생각의 폭을 넓힙니다.
                  정기독서부터 사일런트 북클럽, 글쓰기 문집까지 나에게 맞는 방식으로 참여해 보세요.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => { setActiveTab('reviews'); setIsWriteOpen(true); }}
                    className="flex items-center gap-2 bg-[#E3AD97] hover:bg-[#D99B82] text-[#231915] font-bold px-6 py-3.5 rounded-xl shadow-sm transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    STBC의 책장 기록하기
                  </button>
                  <a
                    href="https://www.instagram.com/stbookclub_"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-6 py-3.5 rounded-xl transition-all"
                  >
                    stbookclub_ 둘러보기
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* 우측: 각진 흰 테두리 폴라로이드 4장 자유 배치 + 나눔손글씨 캡션 + 차라라락 애니메이션 */}
              <div className="lg:col-span-6">
                <div className="grid grid-cols-12 gap-3 sm:gap-4 p-2 sm:p-4">
                  {polaroidConfigs.map((cfg) => {
                    const photo = getHeroSlot(cfg.slot);
                    return (
                      <div
                        key={cfg.slot}
                        style={{ animationDelay: cfg.delay }}
                        onClick={() => {
                          if (isAdmin) {
                            setEditingHeroSlot(photo);
                            setHeroCaptionInput(photo.caption || '');
                          }
                        }}
                        className={`${cfg.wrapperClass} anim-polaroid bg-white p-2.5 pb-4 shadow-xl transition-transform duration-300 rounded-none relative ${
                          isAdmin ? 'cursor-pointer ring-2 ring-[#E3AD97]' : ''
                        }`}
                      >
                        {/* 각진 사진 영역 (rounded 없음) */}
                        <div className={`w-full ${cfg.imgHeight} bg-[#EAE6DF] overflow-hidden rounded-none`}>
                          {photo.image_url ? (
                            <img
                              src={photo.image_url}
                              alt={photo.caption || `활동 사진 ${cfg.slot}`}
                              className="w-full h-full object-cover rounded-none"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-[#8C857B] text-xs gap-1">
                              <Camera className="w-5 h-5 opacity-60" />
                              <span>{isAdmin ? '클릭해 사진 추가' : 'ST BOOK CLUB'}</span>
                            </div>
                          )}
                        </div>

                        {/* 폴라로이드 하단 흰 여백 + 나눔손글씨 캡션 */}
                        <div className="pt-2.5 px-1 text-center">
                          <p className="font-handwriting text-xl sm:text-2xl text-[#222624] leading-none truncate">
                            {photo.caption || 'ST BOOK CLUB'}
                          </p>
                        </div>

                        {isAdmin && (
                          <div className="absolute top-1.5 right-1.5 px-2 py-0.5 bg-[#E3AD97] text-[#1D2420] text-[11px] font-bold flex items-center gap-1 shadow">
                            <Camera className="w-3 h-3" /> 수정
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 하단 요약 바 (3열 균등 간격 정렬) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-14 pt-8 border-t border-white/15">
              <div className="flex flex-col justify-start">
                <div className="text-xl sm:text-2xl font-extrabold tracking-tight">제1학생회관 211호</div>
                <div className="text-xs sm:text-sm text-white/75 mt-1.5">동아리방 및 도서 대여</div>
              </div>
              <div className="flex flex-col justify-start md:border-l md:border-white/10 md:pl-8">
                <div className="text-xl sm:text-2xl font-extrabold tracking-tight">독서활동</div>
                <div className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
                  정기독서 · 우독서 · 우책소 · 사일런트 북클럽 · 미니정기독서 · 심화 독서 프로젝트
                </div>
              </div>
              <div className="flex flex-col justify-start md:border-l md:border-white/10 md:pl-8">
                <div className="text-xl sm:text-2xl font-extrabold tracking-tight">{reviews.length}권</div>
                <div className="text-xs sm:text-sm text-white/75 mt-1.5">STBC의 책장 누적 기록</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 메인 콘텐츠 영역 */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* ================= 1. 동아리 소개 탭 ================= */}
        {activeTab === 'about' && (
          <div className="space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D2420]">ST BOOK CLUB은 이렇게 활동합니다</h2>
                <p className="text-sm text-[#5A524E] mt-1">카드를 클릭하면 실제 활동 사진 피드와 소개를 슬라이드로 볼 수 있습니다.</p>
              </div>
              <span className="text-xs font-medium text-[#5A524E]">원하는 요일과 활동만 골라 자유롭게 참여할 수 있습니다.</span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ACTIVITIES.map((act) => {
                const count = activityPhotos.filter(p => p.activity_id === act.id).length;
                return (
                  <div
                    key={act.id}
                    onClick={() => {
                      setSelectedActivity(act);
                      setSlideIndex(0);
                      setEditingFeedCaption(false);
                    }}
                    className="group cursor-pointer bg-white rounded-2xl border border-[#E3AD97]/60 hover:border-[#12533C] p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-[#E9F1ED] text-[#12533C] text-[11px] font-bold">
                          {act.badge}
                        </span>
                        <span className="text-[11px] font-semibold text-[#7A827D] group-hover:text-[#12533C] flex items-center gap-1">
                          <Camera className="w-3.5 h-3.5" /> {count}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-lg text-[#1D2420] mb-2.5 group-hover:text-[#12533C] transition-colors">
                        {act.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#545D57] leading-relaxed">
                        {act.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F4EAE5] space-y-1.5 text-xs text-[#68706B]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#12533C] shrink-0" />
                        <span>{act.schedule}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C97B5E] shrink-0" />
                        <span>{act.place}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= 2. 함께 읽은 책 탭 ================= */}
        {activeTab === 'books' && !selectedBookDetail && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D2420] mb-2">함께 읽은 책</h2>
                <p className="text-sm text-[#5A524E]">정기독서와 주간 모임, 심화 프로젝트에서 부원들과 함께 읽고 이야기를 나눈 도서입니다.</p>
              </div>

              {isAdmin && (
                <button
                  onClick={openCreateBookModal}
                  className="flex items-center gap-2 bg-[#12533C] hover:bg-[#0D3E2D] text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" /> 새 책 추가하기
                </button>
              )}
            </div>

            {loading ? (
              <div className="text-center py-16 text-[#5A524E] flex flex-col items-center gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#12533C]" />
                <span>도서 목록을 불러오는 중입니다...</span>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {books.map((book) => (
                  <div key={book.id} className="bg-white rounded-2xl border border-[#E3AD97]/60 p-6 flex gap-5 shadow-xs hover:shadow-md transition-all relative">
                    <div className={`w-24 sm:w-28 h-36 shrink-0 rounded-xl overflow-hidden ${book.color || 'bg-[#12533C]'} text-white flex flex-col justify-between shadow-inner`}>
                      {book.cover_url ? (
                        <img src={book.cover_url} alt={book.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="p-3.5 h-full flex flex-col justify-between">
                          <span className="text-[11px] opacity-80 leading-tight">{book.author}</span>
                          <span className="font-bold text-sm leading-snug break-keep">{book.title}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#E3AD97]/35 text-[#4D2E20]">
                            {book.term}
                          </span>
                          {isAdmin && (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => openEditBookModal(book)}
                                className="p-1.5 rounded-lg bg-[#F5EBE6] hover:bg-[#EBD9D0] text-[#1D2420]"
                                title="책 정보 수정"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteBook(book.id)}
                                className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                                title="책 삭제"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                        <h3 className="font-extrabold text-lg sm:text-xl text-[#1D2420]">{book.title}</h3>
                        <p className="text-xs text-[#68706B] mb-2.5">{book.author}</p>
                        <p className="text-sm text-[#4F5852] leading-relaxed line-clamp-3">{book.summary}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#F4EAE5] flex flex-wrap items-center gap-4">
                        <button
                          onClick={() => openNotionDetail(book)}
                          className="text-xs font-extrabold text-[#12533C] hover:underline flex items-center gap-1"
                        >
                          활동 들여다보기 <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setNewReview({ ...newReview, bookTitle: book.title, author: book.author });
                            setActiveTab('reviews');
                            setIsWriteOpen(true);
                          }}
                          className="text-xs font-semibold text-[#7A7267] hover:text-[#1D2420] flex items-center gap-1"
                        >
                          STBC의 책장에 감상 남기기 →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= 2-1. 노션 스타일 '활동 들여다보기' 상세 페이지 ================= */}
        {activeTab === 'books' && selectedBookDetail && (
          <div className="max-w-4xl mx-auto">
            <button
              onClick={() => setSelectedBookDetail(null)}
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#4F5852] hover:text-[#12533C]"
            >
              <ArrowLeft className="w-4 h-4" /> 함께 읽은 책 목록으로 돌아가기
            </button>

            <div className="bg-white rounded-3xl border border-[#E3AD97]/60 shadow-sm overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-[#12533C] to-[#1D6F52]" />

              <div className="px-6 sm:px-10 pb-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 mb-6">
                  <div className="flex items-end gap-4">
                    <div className={`w-20 h-28 rounded-xl overflow-hidden border-4 border-white shadow-md ${selectedBookDetail.color || 'bg-[#12533C]'} text-white flex items-center justify-center p-2 text-center`}>
                      {selectedBookDetail.cover_url ? (
                        <img src={selectedBookDetail.cover_url} alt={selectedBookDetail.title} className="w-full h-full object-cover" />
                      ) : (
                        <span className="font-bold text-xs leading-tight">{selectedBookDetail.title}</span>
                      )}
                    </div>
                    <div className="pb-1">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-[#E9F1ED] text-[#12533C]">
                        {selectedBookDetail.term}
                      </span>
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D2420] mt-1">{selectedBookDetail.title}</h1>
                      <p className="text-sm text-[#636B66]">{selectedBookDetail.author}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => {
                        setNewReview({ ...newReview, bookTitle: selectedBookDetail.title, author: selectedBookDetail.author });
                        setActiveTab('reviews');
                        setIsWriteOpen(true);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#E3AD97] hover:bg-[#D99B82] text-[#231915] text-xs font-bold transition-all"
                    >
                      + STBC의 책장에 감상평 쓰기
                    </button>

                    {isAdmin && !isEditingNotion && (
                      <button
                        onClick={() => setIsEditingNotion(true)}
                        className="px-4 py-2 rounded-xl bg-[#12533C] text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> 페이지 편집 · PDF 업로드
                      </button>
                    )}
                  </div>
                </div>

                {isEditingNotion ? (
                  <div className="space-y-5 bg-[#FAF5F2] p-6 rounded-2xl border border-[#E3AD97]/50">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#4F5852] mb-1">진행 시기 / 트랙</label>
                        <input
                          type="text"
                          value={notionDraft.notion_date}
                          onChange={(e) => setNotionDraft({ ...notionDraft, notion_date: e.target.value })}
                          placeholder="예: 2026-2학기 1차 정기독서"
                          className="w-full px-3.5 py-2 rounded-xl border border-[#DCD6C8] bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#4F5852] mb-1">모임 장소</label>
                        <input
                          type="text"
                          value={notionDraft.notion_place}
                          onChange={(e) => setNotionDraft({ ...notionDraft, notion_place: e.target.value })}
                          placeholder="예: 제1학생회관 211호 / 근처 카페"
                          className="w-full px-3.5 py-2 rounded-xl border border-[#DCD6C8] bg-white text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4F5852] mb-1">활동 기록 · 발제문 · 토론 요약 (노션 본문)</label>
                      <textarea
                        rows={10}
                        value={notionDraft.notion_content}
                        onChange={(e) => setNotionDraft({ ...notionDraft, notion_content: e.target.value })}
                        placeholder="발제 질문, 조별 토론 내용, 인상 깊은 구절 등을 자유롭게 작성하세요."
                        className="w-full px-4 py-3 rounded-xl border border-[#DCD6C8] bg-white text-sm leading-relaxed"
                      />
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-dashed border-[#12533C]/40">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-[#1D2420]">📎 활동지 / 발제문 PDF 첨부</div>
                          <div className="text-xs text-[#68706B] mt-0.5">
                            {notionDraft.pdf_name ? `현재 첨부됨: ${notionDraft.pdf_name}` : '첨부된 PDF 파일이 없습니다.'}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            ref={notionPdfFileRef}
                            type="file"
                            accept="application/pdf"
                            onChange={handleNotionPdfUpload}
                            className="hidden"
                          />
                          <button
                            type="button"
                            disabled={uploadingMedia}
                            onClick={() => notionPdfFileRef.current?.click()}
                            className="px-3.5 py-2 rounded-lg bg-[#E9F1ED] text-[#12533C] text-xs font-bold flex items-center gap-1.5 hover:bg-[#DCE8E2]"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            {uploadingMedia ? '업로드 중...' : 'PDF 파일 선택'}
                          </button>
                          {notionDraft.pdf_url && (
                            <button
                              type="button"
                              onClick={() => setNotionDraft({ ...notionDraft, pdf_url: '', pdf_name: '' })}
                              className="px-2.5 py-2 rounded-lg bg-red-50 text-red-600 text-xs font-semibold"
                            >
                              삭제
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingNotion(false)}
                        className="px-4 py-2 rounded-xl text-sm font-semibold text-[#636B66] hover:bg-[#EAE6DC]"
                      >
                        취소
                      </button>
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={handleSaveNotionDetail}
                        className="px-6 py-2 rounded-xl text-sm font-bold bg-[#12533C] text-white"
                      >
                        {submitting ? '저장 중...' : '기록 저장하기'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#FAF5F2] border border-[#EBDAD2] text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#12533C]" />
                        <span className="text-[#7A827D] w-16">진행 시기</span>
                        <span className="font-semibold text-[#1D2420]">{selectedBookDetail.notion_date || '-'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#C97B5E]" />
                        <span className="text-[#7A827D] w-16">모임 장소</span>
                        <span className="font-semibold text-[#1D2420]">{selectedBookDetail.notion_place || '-'}</span>
                      </div>
                    </div>

                    <div className="prose max-w-none text-[#262E29] text-sm sm:text-base leading-relaxed whitespace-pre-line bg-white py-2">
                      {selectedBookDetail.notion_content || '아직 작성된 활동 기록이 없습니다.'}
                    </div>

                    {selectedBookDetail.pdf_url && (
                      <div className="pt-4 border-t border-[#ECE8DD] space-y-3">
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-[#F4F7F5] border border-[#D7E3DC]">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#12533C] text-white flex items-center justify-center">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-[#1D2420]">{selectedBookDetail.pdf_name || '활동 자료.pdf'}</div>
                              <div className="text-xs text-[#636B66]">첨부된 PDF 문서</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <a
                              href={selectedBookDetail.pdf_url}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3.5 py-2 rounded-xl bg-white border border-[#D7E3DC] text-xs font-bold text-[#12533C] hover:bg-[#E9F1ED] flex items-center gap-1"
                            >
                              <ExternalLink className="w-3.5 h-3.5" /> 새 창에서 보기
                            </a>
                            <a
                              href={selectedBookDetail.pdf_url}
                              download
                              className="px-3.5 py-2 rounded-xl bg-[#12533C] text-white text-xs font-bold flex items-center gap-1"
                            >
                              <Download className="w-3.5 h-3.5" /> 다운로드
                            </a>
                          </div>
                        </div>

                        <iframe
                          src={selectedBookDetail.pdf_url}
                          title={selectedBookDetail.pdf_name || 'PDF 미리보기'}
                          className="w-full h-[520px] rounded-2xl border border-[#E4E0D5]"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= 3. STBC의 책장 (감상평 게시판) ================= */}
        {activeTab === 'reviews' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D2420] mb-1">STBC의 책장</h2>
                <p className="text-sm text-[#5A524E]">부원들이 읽은 책의 한 줄 평과 감상을 자유롭게 기록하고 나누는 공간입니다.</p>
              </div>
              <button
                onClick={() => setIsWriteOpen(!isWriteOpen)}
                className="flex items-center justify-center gap-2 bg-[#12533C] hover:bg-[#0D3E2D] text-white font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all"
              >
                {isWriteOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {isWriteOpen ? '작성 닫기' : '새 감상평 기록'}
              </button>
            </div>

            {isWriteOpen && (
              <form onSubmit={handleAddReview} className="bg-white rounded-2xl border-2 border-[#12533C]/30 p-6 mb-8 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
                  <h3 className="font-bold text-lg text-[#1D2420]">📖 STBC의 책장에 감상 남기기</h3>
                  <span className="text-xs text-[#68706B]">* 모든 부원에게 실시간 공유됩니다</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#4F5852] mb-1">책 제목 *</label>
                    <input
                      type="text" required placeholder="예: 싯다르타"
                      value={newReview.bookTitle}
                      onChange={(e) => setNewReview({ ...newReview, bookTitle: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6C8] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4F5852] mb-1">지은이</label>
                    <input
                      type="text" placeholder="예: 헤르만 헤세"
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6C8] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#4F5852] mb-1">작성자 (학번/이름) *</label>
                    <input
                      type="text" required placeholder="예: 26학번 김과기"
                      value={newReview.nickname}
                      onChange={(e) => setNewReview({ ...newReview, nickname: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6C8] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4F5852] mb-1">별점</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6C8] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#12533C]"
                    >
                      <option value={5}>★★★★★ (5점 - 인생 책!)</option>
                      <option value={4}>★★★★☆ (4점 - 추천해요)</option>
                      <option value={3}>★★★☆☆ (3점 - 흥미로웠어요)</option>
                      <option value={2}>★★☆☆☆ (2점 - 아쉬웠어요)</option>
                      <option value={1}>★☆☆☆☆ (1점 - 취향이 아니었어요)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4F5852] mb-1">삭제용 비밀번호</label>
                    <input
                      type="password" placeholder="숫자 4자리 (기본 1234)"
                      value={newReview.password}
                      onChange={(e) => setNewReview({ ...newReview, password: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6C8] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#12533C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4F5852] mb-1">인상 깊었던 문장 (선택)</label>
                  <input
                    type="text" placeholder="책 속에서 밑줄 긋고 싶었던 문장을 적어주세요."
                    value={newReview.quote}
                    onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6C8] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#12533C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4F5852] mb-1">자유 감상평 *</label>
                  <textarea
                    rows={4} required placeholder="책을 읽으며 느낀 점이나 부원들과 나누고 싶은 이야기를 적어주세요."
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6C8] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#12533C]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setIsWriteOpen(false)} className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#636B66] hover:bg-[#EAE6DC]">취소</button>
                  <button type="submit" disabled={submitting} className="px-6 py-2.5 rounded-xl text-sm font-bold bg-[#12533C] hover:bg-[#0D3E2D] text-white shadow-sm disabled:opacity-50">
                    {submitting ? '등록 중...' : '감상평 등록하기'}
                  </button>
                </div>
              </form>
            )}

            <div className="relative mb-6">
              <Search className="w-4 h-4 text-[#7A827D] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text" placeholder="책 제목, 지은이, 작성자 또는 내용으로 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#E3AD97]/60 text-sm focus:outline-none focus:border-[#12533C]"
              />
            </div>

            {loading ? (
              <div className="text-center py-16 text-[#5A524E] flex flex-col items-center gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#12533C]" />
                <span>책장에서 감상평을 불러오는 중입니다...</span>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredReviews.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-2xl border border-[#E3AD97]/60 text-[#636B66]">
                    아직 등록된 감상평이 없습니다. 첫 번째 감상평을 남겨보세요!
                  </div>
                ) : (
                  filteredReviews.map((review) => {
                    const isExpanded = expandedReviewId === review.id;
                    const commentsList = review.comments || [];
                    return (
                      <article key={review.id} className="bg-white rounded-2xl border border-[#E3AD97]/60 p-6 shadow-xs">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-extrabold text-lg text-[#1D2420]">{review.book_title}</h3>
                              <span className="text-sm text-[#68706B]">| {review.author}</span>
                            </div>
                            <div className="flex items-center gap-1 mt-1 text-amber-500">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-[#7A827D]">
                            <span className="font-bold text-[#12533C] bg-[#E9F1ED] px-2.5 py-1 rounded-md">{review.nickname}</span>
                            <span>{new Date(review.created_at).toLocaleDateString('ko-KR')}</span>
                            <button
                              onClick={() => handleDeleteReview(review)}
                              title={isAdmin ? '관리자 권한으로 즉시 삭제' : '감상평 삭제'}
                              className={`p-1 rounded transition-colors ${isAdmin ? 'text-red-500 hover:bg-red-50' : 'text-stone-400 hover:text-red-500'}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {review.quote && (
                          <blockquote className="my-3 px-4 py-3 rounded-xl bg-[#FAF5F2] border-l-4 border-[#12533C] text-sm italic text-[#3F4742] flex gap-2">
                            <Quote className="w-4 h-4 text-[#12533C] shrink-0 mt-0.5" />
                            <span>{review.quote}</span>
                          </blockquote>
                        )}

                        <p className="text-[#1D2420] text-sm sm:text-base leading-relaxed whitespace-pre-line mt-3">{review.content}</p>

                        <div className="flex items-center gap-4 mt-5 pt-4 border-t border-[#F4EAE5]">
                          <button
                            onClick={() => handleLike(review)}
                            className="flex items-center gap-1.5 text-xs font-bold text-[#545D57] hover:text-rose-600 transition-colors"
                          >
                            <Heart className={`w-4 h-4 ${review.likes > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
                            공감 {review.likes || 0}
                          </button>
                          <button
                            onClick={() => setExpandedReviewId(isExpanded ? null : review.id)}
                            className="flex items-center gap-1.5 text-xs font-bold text-[#545D57] hover:text-[#12533C] transition-colors"
                          >
                            <MessageSquare className="w-4 h-4" />
                            댓글 {commentsList.length}개
                          </button>
                        </div>

                        {(isExpanded || commentsList.length > 0) && (
                          <div className="mt-4 bg-[#FAF5F2] rounded-xl p-4 space-y-3 border border-[#EBDAD2]">
                            {commentsList.map((c) => (
                              <div key={c.id} className="text-sm flex items-center justify-between gap-2 border-b border-[#EBDAD2] last:border-0 pb-2 last:pb-0">
                                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 flex-1">
                                  <span className="font-bold text-xs text-[#12533C] shrink-0">{c.nickname}</span>
                                  <span className="text-[#2E3531]">{c.content}</span>
                                </div>
                                <button
                                  onClick={() => handleDeleteComment(c)}
                                  title={isAdmin ? '관리자 권한으로 댓글 삭제' : '댓글 삭제'}
                                  className={`p-1 rounded shrink-0 transition-colors ${isAdmin ? 'text-red-500 hover:bg-red-100' : 'text-stone-400 hover:text-red-500'}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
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
                                className="sm:w-28 px-3 py-2 rounded-lg border border-[#DCD6C8] bg-white text-xs focus:outline-none"
                              />
                              <input
                                type="password" placeholder="비밀번호(4자리)"
                                value={commentInputs[review.id]?.password || ''}
                                onChange={(e) => setCommentInputs({
                                  ...commentInputs,
                                  [review.id]: { ...commentInputs[review.id], password: e.target.value }
                                })}
                                className="sm:w-28 px-3 py-2 rounded-lg border border-[#DCD6C8] bg-white text-xs focus:outline-none"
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
                                  className="flex-1 px-3 py-2 rounded-lg border border-[#DCD6C8] bg-white text-xs focus:outline-none"
                                />
                                <button
                                  onClick={() => handleAddComment(review.id)}
                                  className="px-3.5 py-2 rounded-lg bg-[#12533C] text-white text-xs font-bold hover:bg-[#0D3E2D] flex items-center gap-1 shrink-0"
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

        {/* ================= 4. 안내 · 규정 탭 ================= */}
        {activeTab === 'faq' && (
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-2.5 mb-2">
              <HelpCircle className="w-6 h-6 text-[#12533C]" />
              <h2 className="text-2xl font-extrabold text-[#1D2420]">안내 · 규정 및 자주 묻는 질문</h2>
            </div>
            <p className="text-sm text-[#5A524E] mb-8">ST BOOK CLUB 운영 안내와 신입 부원분들이 자주 묻는 질문입니다.</p>

            <div className="space-y-3">
              {FAQS.map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-[#E3AD97]/60 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between font-bold text-[#1D2420] hover:bg-[#FAF5F2] transition-colors"
                  >
                    <span>Q. {item.q}</span>
                    {openFaq === idx ? <ChevronUp className="w-5 h-5 text-[#12533C]" /> : <ChevronDown className="w-5 h-5 text-[#7A827D]" />}
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#4F5852] leading-relaxed border-t border-[#F4EAE5]">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* 하단 푸터 */}
      <footer className="border-t border-[#E3AD97]/60 bg-[#FAF8F3] mt-16 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#636B66]">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#12533C]" />
            <span className="font-bold text-[#1D2420]">서울과학기술대학교 중앙 독서동아리 ST BOOK CLUB</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/stbookclub_"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#12533C] font-medium"
            >
              Instagram: @stbookclub_
            </a>
            <button onClick={() => setIsApplyModalOpen(true)} className="text-[#12533C] font-bold hover:underline">
              상시모집 안내
            </button>
            <button
              onClick={handleToggleAdmin}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F6E9E3] hover:bg-[#E3AD97]/40 border border-[#E3AD97] text-xs font-semibold text-[#3B2A22]"
            >
              {isAdmin ? <><Unlock className="w-3 h-3 text-[#12533C]" /> 관리자 ON</> : <><Lock className="w-3 h-3" /> 관리자 모드</>}
            </button>
          </div>
        </div>
      </footer>

      {/* ================= 모달 1: 표지 폴라로이드 4칸 관리자 수정 모달 ================= */}
      {editingHeroSlot && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E3AD97] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-[#1D2420]">폴라로이드 {editingHeroSlot.slot}번 수정</h3>
              <button onClick={() => setEditingHeroSlot(null)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-44 overflow-hidden bg-[#12533C] flex items-center justify-center">
              {editingHeroSlot.image_url ? (
                <img src={editingHeroSlot.image_url} alt="미리보기" className="w-full h-full object-cover" />
              ) : (
                <span className="text-white/60 text-xs">등록된 사진이 없습니다</span>
              )}
            </div>

            <div>
              <input ref={heroFileRef} type="file" accept="image/*" onChange={handleHeroPhotoUpload} className="hidden" />
              <button
                type="button"
                disabled={uploadingMedia}
                onClick={() => heroFileRef.current?.click()}
                className="w-full py-2.5 rounded-xl bg-[#E9F1ED] hover:bg-[#DCE8E2] text-[#12533C] text-sm font-bold flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                {uploadingMedia ? '사진 업로드 중...' : '새 사진 파일 선택하여 교체'}
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4F5852] mb-1">폴라로이드 하단 손글씨 문구 (나눔손글씨 적용)</label>
              <input
                type="text"
                value={heroCaptionInput}
                onChange={(e) => setHeroCaptionInput(e.target.value)}
                placeholder="예: 주간 독서활동 / 정기독서 토론"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD6C8] text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setEditingHeroSlot(null)} className="px-4 py-2 rounded-xl text-sm text-[#636B66]">닫기</button>
              <button onClick={handleSaveHeroCaption} className="px-5 py-2 rounded-xl bg-[#12533C] text-white text-sm font-bold">저장하기</button>
            </div>
          </div>
        </div>
      )}

      {/* ================= 모달 2: 활동 카드 인스타그램 피드 모달 ================= */}
      {selectedActivity && (() => {
        const photos = activityPhotos.filter(p => p.activity_id === selectedActivity.id);
        const total = photos.length;
        const safeIndex = total > 0 ? Math.min(slideIndex, total - 1) : 0;
        const currentPhoto = total > 0 ? photos[safeIndex] : null;

        return (
          <div
            onClick={() => setSelectedActivity(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E3AD97] flex flex-col max-h-[92vh]"
            >
              {/* 인스타 상단 프로필 바: 공식 로고 + stbookclub_ + stbc활동 */}
              <div className="px-5 py-3.5 border-b border-[#EFECE6] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#12533C] overflow-hidden flex items-center justify-center border border-[#12533C]/20 shrink-0">
                    <img
                      src="/logo.png"
                      alt="stbookclub_"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-extrabold text-sm text-[#1D2420]">stbookclub_</div>
                    <div className="text-[11px] text-[#68706B]">stbc활동</div>
                  </div>
                </div>
                <button onClick={() => setSelectedActivity(null)} className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 인스타 이미지 캐러셀 영역 */}
              <div className="relative bg-stone-900 aspect-square w-full flex items-center justify-center overflow-hidden select-none">
                {currentPhoto ? (
                  <img
                    src={currentPhoto.image_url}
                    alt={currentPhoto.caption || selectedActivity.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center px-6 text-white/75 space-y-2">
                    <Camera className="w-10 h-10 mx-auto opacity-50" />
                    <p className="text-sm font-semibold">아직 등록된 활동 사진이 없습니다.</p>
                    <p className="text-xs text-white/50">
                      {isAdmin ? '아래에서 첫 번째 활동 사진을 업로드해 보세요!' : '곧 활동 사진이 업데이트될 예정입니다.'}
                    </p>
                  </div>
                )}

                {/* 우측 상단 사진 카운터 배지 */}
                {total > 0 && (
                  <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-black/65 text-white text-xs font-bold tracking-wider backdrop-blur-xs">
                    {safeIndex + 1} / {total}
                  </div>
                )}

                {/* 좌우 넘기기 화살표 버튼 */}
                {total > 1 && (
                  <>
                    <button
                      onClick={() => {
                        setSlideIndex((prev) => (prev - 1 + total) % total);
                        setEditingFeedCaption(false);
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#1D2420] flex items-center justify-center shadow-md transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => {
                        setSlideIndex((prev) => (prev + 1) % total);
                        setEditingFeedCaption(false);
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#1D2420] flex items-center justify-center shadow-md transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* 하단 인디케이터 점(Dots) */}
                {total > 0 && (
                  <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-xs">
                    {photos.map((p, idx) => (
                      <button
                        key={p.id}
                        onClick={() => { setSlideIndex(idx); setEditingFeedCaption(false); }}
                        className={`rounded-full transition-all ${
                          idx === safeIndex ? 'w-2 h-2 bg-[#E3AD97] scale-110' : 'w-1.5 h-1.5 bg-white/55 hover:bg-white/85'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* 사진별 설명(캡션) & 관리자 업로드 영역 */}
              <div className="p-5 overflow-y-auto space-y-4">
                {currentPhoto ? (
                  <div>
                    {editingFeedCaption && isAdmin ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={feedCaptionDraft}
                          onChange={(e) => setFeedCaptionDraft(e.target.value)}
                          className="flex-1 px-3 py-1.5 rounded-lg border border-[#DCD6C8] text-sm"
                        />
                        <button
                          onClick={() => handleUpdateFeedCaption(currentPhoto.id)}
                          className="px-3 py-1.5 rounded-lg bg-[#12533C] text-white text-xs font-bold"
                        >
                          저장
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm text-[#1D2420] leading-relaxed">
                          <span className="font-extrabold text-[#12533C] mr-2">stbookclub_</span>
                          {currentPhoto.caption || selectedActivity.desc}
                        </p>
                        {isAdmin && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => {
                                setFeedCaptionDraft(currentPhoto.caption || '');
                                setEditingFeedCaption(true);
                              }}
                              className="p-1.5 rounded-lg bg-[#F5EBE6] text-[#1D2420] hover:bg-[#EBD9D0]"
                              title="설명 수정"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteFeedPhoto(currentPhoto.id, total)}
                              className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                              title="사진 삭제"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-[#545D57] leading-relaxed">{selectedActivity.desc}</p>
                )}

                {isAdmin && (
                  <div className="pt-3 border-t border-[#EFECE6] space-y-2.5">
                    <div className="text-xs font-extrabold text-[#12533C]">📸 관리자 사진 추가</div>
                    <input
                      type="text"
                      placeholder="이 사진에 달 간단한 설명이나 소개글 입력..."
                      value={newFeedCaption}
                      onChange={(e) => setNewFeedCaption(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#DCD6C8] bg-[#FAF8F4] text-xs focus:outline-none focus:border-[#12533C]"
                    />
                    <input
                      ref={feedFileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAddFeedPhoto}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingMedia}
                      onClick={() => feedFileRef.current?.click()}
                      className="w-full py-2.5 rounded-xl bg-[#12533C] hover:bg-[#0D3E2D] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {uploadingMedia ? '사진 업로드 중...' : '사진 선택하고 피드에 올리기'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ================= 모달 3: 관리자 새 책 추가 / 수정 모달 ================= */}
      {isBookFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleSaveBook} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E3AD97] space-y-4">
            <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
              <h3 className="font-extrabold text-lg text-[#1D2420]">
                {editingBookId ? '도서 정보 수정' : '함께 읽은 책 추가'}
              </h3>
              <button type="button" onClick={() => setIsBookFormOpen(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#4F5852] mb-1">책 제목 *</label>
                <input
                  type="text" required
                  value={bookForm.title}
                  onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                  placeholder="예: 모순"
                  className="w-full px-3 py-2 rounded-xl border border-[#DCD6C8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#4F5852] mb-1">저자 *</label>
                <input
                  type="text" required
                  value={bookForm.author}
                  onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                  placeholder="예: 양귀자"
                  className="w-full px-3 py-2 rounded-xl border border-[#DCD6C8] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4F5852] mb-1">활동 구분 배지</label>
              <input
                type="text"
                value={bookForm.term}
                onChange={(e) => setBookForm({ ...bookForm, term: e.target.value })}
                placeholder="예: 정기도서 선정작 / 단편소설 추천작 / 심화 프로젝트 추천"
                className="w-full px-3 py-2 rounded-xl border border-[#DCD6C8] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4F5852] mb-1">책 소개 요약</label>
              <textarea
                rows={3}
                value={bookForm.summary}
                onChange={(e) => setBookForm({ ...bookForm, summary: e.target.value })}
                placeholder="이 책을 함께 읽으며 나눈 핵심 주제를 간단히 적어주세요."
                className="w-full px-3 py-2 rounded-xl border border-[#DCD6C8] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4F5852] mb-1">책 표지 이미지 (선택 — 미등록 시 초록색 기본 표지)</label>
              <div className="flex items-center gap-2">
                <input ref={bookCoverFileRef} type="file" accept="image/*" onChange={handleBookCoverUpload} className="hidden" />
                <button
                  type="button"
                  disabled={uploadingMedia}
                  onClick={() => bookCoverFileRef.current?.click()}
                  className="px-3.5 py-2 rounded-xl bg-[#E9F1ED] text-[#12533C] text-xs font-bold flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {uploadingMedia ? '업로드 중...' : '표지 이미지 업로드'}
                </button>
                {bookForm.cover_url && (
                  <button
                    type="button"
                    onClick={() => setBookForm({ ...bookForm, cover_url: '' })}
                    className="text-xs text-red-600 underline"
                  >
                    이미지 제거
                  </button>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setIsBookFormOpen(false)} className="px-4 py-2 rounded-xl text-sm text-[#636B66]">취소</button>
              <button type="submit" disabled={submitting} className="px-5 py-2 rounded-xl bg-[#12533C] text-white text-sm font-bold">
                {submitting ? '저장 중...' : '저장하기'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= 모달 4: 신입부원 상시모집 안내 모달 ================= */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E3AD97] relative">
            <button onClick={() => setIsApplyModalOpen(false)} className="absolute right-4 top-4 text-stone-400 hover:text-stone-700">
              <X className="w-5 h-5" />
            </button>
            <div className="w-11 h-11 rounded-xl bg-[#E3AD97]/30 text-[#12533C] flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-[#1D2420] mb-2">ST BOOK CLUB 신입부원 모집 안내</h3>
            <p className="text-sm text-[#545D57] leading-relaxed mb-4">
              서울과학기술대학교 학우라면 전공·학년 무관 누구나 상시 지원 가능합니다!
            </p>
            <div className="bg-[#FAF5F2] rounded-xl p-4 space-
