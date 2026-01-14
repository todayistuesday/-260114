
import React, { useState, useRef } from 'react';
import { ProductType, RegistrationStep, PeriodSubType, DateTimeSubType } from '../types';
import { 
  AlertCircle, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2,
  Plus,
  X,
  Bold,
  Italic,
  Underline,
  ImagePlus,
  Hash,
  Trash2,
  Edit3,
  Globe,
  Monitor,
  Store,
  Check,
  Info,
  CheckSquare,
  Repeat
} from 'lucide-react';

interface Ticket {
  id: string;
  name: string;
  salePrice: string;
  originalPrice: string;
  channels: string[];
  description: string;
  isActive: boolean;
  isMandatory: boolean;
  minQty: string;
  maxQty: string;
  isMultiUse: boolean;
  maxUsage: string;
}

interface ProductFormProps {
  initialType: ProductType;
  label: string;
  onCancel: () => void;
  onSave?: (data: any) => void;
}

export const generateInteractiveHTML = (title: string, label: string, data: any, viewType: string) => {
  return `
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>${title} - Preview</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;700;900&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Pretendard', sans-serif; background-color: #f1f1f4; }
    input[type="date"]::-webkit-calendar-picker-indicator,
    input[type="time"]::-webkit-calendar-picker-indicator {
      position: absolute; left: 0; top: 0; width: 100%; height: 100%; cursor: pointer; opacity: 0; z-index: 10;
    }
  </style>
</head>
<body class="p-10">
  <div class="max-w-4xl mx-auto bg-white rounded-[40px] p-12 shadow-2xl border border-gray-100">
    <h1 class="text-4xl font-black text-gray-900 mb-2">${title}</h1>
    <pre class="text-sm font-mono text-gray-700 overflow-auto bg-gray-50 p-6 rounded-2xl mt-6">${JSON.stringify(data, null, 2)}</pre>
  </div>
</body>
</html>`;
};

const ProductForm: React.FC<ProductFormProps> = ({ label, onCancel }) => {
  const [step, setStep] = useState<RegistrationStep>(RegistrationStep.TYPE_SELECT);
  const [mainType, setMainType] = useState<'PERIOD' | 'DATETIME' | null>(null);
  const [subType, setSubType] = useState<PeriodSubType | DateTimeSubType | null>(null);
  
  const nameRef = useRef<HTMLInputElement>(null);
  const useStartRef = useRef<HTMLInputElement>(null);
  const salesStartRef = useRef<HTMLInputElement>(null);

  const [basicInfo, setBasicInfo] = useState({
    name: '',
    useStart: '',
    useEnd: '',
    useStartTime: '00:00',
    useEndTime: '23:59',
    salesStart: '',
    salesEnd: '',
    salesStartTime: '00:00',
    salesEndTime: '23:59',
    days: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false },
    isCompanySame: true,
    address: '',
    contact: '',
    images: [] as string[],
    details: ''
  });

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);

  const [ticketForm, setTicketForm] = useState({
    name: '',
    salePrice: '',
    originalPrice: '',
    channels: ['ONLINE', 'KIOSK', 'FIELD'],
    description: '',
    isActive: true,
    isMandatory: false,
    minQty: '1',
    maxQty: '10',
    isMultiUse: false,
    maxUsage: '1'
  });

  const validateBasicInfo = () => {
    if (!basicInfo.name.trim()) {
      alert('상품 기본 명칭을 입력해 주세요.');
      nameRef.current?.focus();
      return false;
    }
    return true;
  };

  const handleDayToggle = (day: string) => {
    setBasicInfo(prev => ({
      ...prev,
      days: { ...prev.days, [day]: !prev.days[day as keyof typeof prev.days] }
    }));
  };

  const addDummyImage = () => {
    if (basicInfo.images.length >= 5) return;
    setBasicInfo(prev => ({
      ...prev,
      images: [...prev.images, `https://picsum.photos/seed/${Math.random()}/1200/800`]
    }));
  };

  const removeImage = (index: number) => {
    setBasicInfo(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const openTicketModal = (ticket: Ticket | null = null) => {
    if (ticket) {
      setEditingTicket(ticket);
      setTicketForm({
        name: ticket.name,
        salePrice: ticket.salePrice,
        originalPrice: ticket.originalPrice,
        channels: ticket.channels,
        description: ticket.description,
        isActive: ticket.isActive,
        isMandatory: ticket.isMandatory || false,
        minQty: ticket.minQty || '1',
        maxQty: ticket.maxQty || '10',
        isMultiUse: ticket.isMultiUse || false,
        maxUsage: ticket.maxUsage || '1'
      });
    } else {
      setEditingTicket(null);
      setTicketForm({
        name: '',
        salePrice: '',
        originalPrice: '',
        channels: ['ONLINE', 'KIOSK', 'FIELD'],
        description: '',
        isActive: true,
        isMandatory: false,
        minQty: '1',
        maxQty: '10',
        isMultiUse: false,
        maxUsage: '1'
      });
    }
    setIsTicketModalOpen(true);
  };

  const saveTicket = () => {
    if (!ticketForm.name || !ticketForm.salePrice) {
      alert('권종명과 판매가는 필수 입력 사항입니다.');
      return;
    }
    if (editingTicket) {
      setTickets(prev => prev.map(t => t.id === editingTicket.id ? { ...t, ...ticketForm } as Ticket : t));
    } else {
      const newTicket: Ticket = {
        id: Math.random().toString(36).substr(2, 9),
        ...ticketForm
      };
      setTickets(prev => [...prev, newTicket]);
    }
    setIsTicketModalOpen(false);
  };

  const deleteTicket = (id: string) => {
    if (confirm('해당 권종을 삭제하시겠습니까?')) {
      setTickets(prev => prev.filter(t => t.id !== id));
    }
  };

  const Stepper = ({ current }: { current: RegistrationStep }) => {
    const steps = [
      { id: RegistrationStep.TYPE_SELECT, label: '유형 선택' },
      { id: RegistrationStep.BASIC_INFO, label: '기본 정보' },
      { id: RegistrationStep.TICKET_PRICE, label: '티켓/가격' },
      { id: RegistrationStep.OTHER_OPTIONS, label: '기타 옵션' },
    ];
    const currentIdx = steps.findIndex(s => s.id === current);
    return (
      <div className="flex items-center justify-center gap-4 mb-16">
        {steps.map((s, idx) => {
          const isPast = idx < currentIdx;
          const isCurrent = idx === currentIdx;
          return (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
                  isCurrent ? 'bg-[#6c33e8] text-white shadow-xl shadow-purple-200 scale-110' :
                  isPast ? 'bg-[#f5f0ff] text-[#6c33e8] border border-purple-100' : 'bg-gray-100 text-gray-300'
                }`}>
                  {isPast ? <CheckCircle2 size={20} /> : <span className="font-black text-[15px]">{idx + 1}</span>}
                </div>
                <span className={`text-[11px] font-black whitespace-nowrap ${isCurrent ? 'text-[#6c33e8]' : 'text-gray-400'}`}>{s.label}</span>
              </div>
              {idx < steps.length - 1 && <div className={`w-12 h-[2px] rounded-full mb-6 ${idx < currentIdx ? 'bg-[#6c33e8]' : 'bg-gray-200'}`} />}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  const renderTypeSelection = () => (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Stepper current={RegistrationStep.TYPE_SELECT} />
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-black text-gray-900 tracking-tight">상품 유형 선택</h2>
        <p className="text-gray-400 font-bold text-lg">관리하실 상품의 판매 방식을 선택해 주세요.</p>
      </div>
      
      <div className="grid grid-cols-2 gap-8">
        <div onClick={() => { setMainType('PERIOD'); setSubType(null); }} className={`relative p-12 rounded-[56px] border-[3px] transition-all cursor-pointer flex items-center gap-8 ${mainType === 'PERIOD' ? 'border-[#6c33e8] bg-white shadow-2xl shadow-purple-100/50' : 'border-white bg-white hover:border-gray-50 shadow-sm'}`}>
          <div className={`w-20 h-20 rounded-[28px] flex items-center justify-center transition-all ${mainType === 'PERIOD' ? 'bg-[#6c33e8] text-white shadow-lg shadow-purple-200/50' : 'bg-[#f8f9fc] text-gray-300'}`}>
            <Calendar size={36} />
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-gray-900">기간을 선택</h3>
            <p className="text-gray-400 font-bold text-sm tracking-tight">정해진 기간 내 이용 가능</p>
          </div>
          {mainType === 'PERIOD' && (
            <div className="absolute top-10 right-10 w-8 h-8 rounded-full border-2 border-[#6c33e8] flex items-center justify-center text-[#6c33e8] bg-white shadow-sm">
              <Check size={18} strokeWidth={4} />
            </div>
          )}
        </div>

        <div onClick={() => { setMainType('DATETIME'); setSubType(null); }} className={`relative p-12 rounded-[56px] border-[3px] transition-all cursor-pointer flex items-center gap-8 ${mainType === 'DATETIME' ? 'border-[#6c33e8] bg-white shadow-2xl shadow-purple-100/50' : 'border-white bg-white hover:border-gray-50 shadow-sm'}`}>
          <div className={`w-20 h-20 rounded-[28px] flex items-center justify-center transition-all ${mainType === 'DATETIME' ? 'bg-[#6c33e8] text-white shadow-lg shadow-purple-200/50' : 'bg-[#f8f9fc] text-gray-300'}`}>
            <Clock size={36} />
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-gray-900">날짜와 시간을 선택</h3>
            <p className="text-gray-400 font-bold text-sm tracking-tight">고객이 날짜와 시간을 선택하여 이용</p>
          </div>
          {mainType === 'DATETIME' && (
            <div className="absolute top-10 right-10 w-8 h-8 rounded-full border-2 border-[#6c33e8] flex items-center justify-center text-[#6c33e8] bg-white shadow-sm">
              <Check size={18} strokeWidth={4} />
            </div>
          )}
        </div>
      </div>

      {/* 복원된 하위 유형 선택 영역 */}
      <div className="min-h-[220px]">
        {mainType && (
          <div className="bg-white rounded-[48px] p-12 shadow-sm border border-gray-100 space-y-10 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="grid grid-cols-2 gap-8">
              {mainType === 'PERIOD' ? (
                <>
                  <button 
                    onClick={() => setSubType('UNLIMITED')} 
                    className={`flex flex-col items-center justify-center p-12 rounded-[40px] transition-all border-2 text-center gap-2 ${subType === 'UNLIMITED' ? 'border-[#6c33e8] bg-white shadow-xl shadow-purple-50' : 'border-gray-50 bg-white hover:border-gray-100'}`}
                  >
                    <span className={`text-2xl font-black ${subType === 'UNLIMITED' ? 'text-[#6c33e8]' : 'text-gray-400'}`}>제한 없음</span>
                    <span className="text-[13px] font-bold text-gray-300">정해진 기간동안 판매 수량 제한 없이 판매합니다</span>
                  </button>
                  <button 
                    onClick={() => setSubType('LIMITED')} 
                    className={`flex flex-col items-center justify-center p-12 rounded-[40px] transition-all border-2 text-center gap-2 ${subType === 'LIMITED' ? 'border-[#6c33e8] bg-white shadow-xl shadow-purple-50' : 'border-gray-50 bg-white hover:border-gray-100'}`}
                  >
                    <span className={`text-2xl font-black ${subType === 'LIMITED' ? 'text-[#6c33e8]' : 'text-gray-400'}`}>수량 제한</span>
                    <span className="text-[13px] font-bold text-gray-300">정해진 기간 동안 제한된 수량만큼 판매합니다</span>
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => setSubType('DATETIME_LIMIT')} 
                    className={`flex flex-col items-center justify-center p-12 rounded-[40px] transition-all border-2 text-center gap-2 ${subType === 'DATETIME_LIMIT' ? 'border-[#6c33e8] bg-white shadow-xl shadow-purple-50' : 'border-gray-50 bg-white hover:border-gray-100'}`}
                  >
                    <span className={`text-2xl font-black ${subType === 'DATETIME_LIMIT' ? 'text-[#6c33e8]' : 'text-gray-400'}`}>날짜 시간 수량 제한</span>
                    <span className="text-[13px] font-bold text-gray-300">선택한 날짜 시간별로 판매 수량을 제어합니다</span>
                  </button>
                  <button 
                    onClick={() => setSubType('TICKET_LIMIT')} 
                    className={`flex flex-col items-center justify-center p-12 rounded-[40px] transition-all border-2 text-center gap-2 ${subType === 'TICKET_LIMIT' ? 'border-[#6c33e8] bg-white shadow-xl shadow-purple-50' : 'border-gray-50 bg-white hover:border-gray-100'}`}
                  >
                    <span className={`text-2xl font-black ${subType === 'TICKET_LIMIT' ? 'text-[#6c33e8]' : 'text-gray-400'}`}>티켓별 수량 제한</span>
                    <span className="text-[13px] font-bold text-gray-300">티켓(권종)별로 판매 수량을 제어합니다</span>
                  </button>
                </>
              )}
            </div>
            
            {/* 복원된 주의사항 배너 */}
            <div className="bg-[#fff9e8] border border-amber-100 p-8 rounded-[32px] flex items-center gap-5">
              <AlertCircle className="text-amber-500 flex-shrink-0" size={24} />
              <p className="text-amber-800 text-[15px] font-bold">상품 유형은 저장 후에는 수정이 불가하오니 신중하게 선택해 주시기 바랍니다.</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center gap-6 pt-6">
        <button onClick={onCancel} className="px-16 py-6 rounded-[32px] bg-[#e6e8f0] text-gray-600 font-black text-xl hover:bg-gray-300 transition-all">취소(목록으로)</button>
        <button 
          disabled={!mainType || !subType} 
          onClick={() => setStep(RegistrationStep.BASIC_INFO)} 
          className={`px-16 py-6 rounded-[32px] font-black text-xl transition-all shadow-2xl ${mainType && subType ? 'bg-[#6c33e8] text-white shadow-purple-200 hover:bg-[#5a28c4] active:scale-95' : 'bg-[#f1f2f6] text-gray-200 cursor-not-allowed shadow-none'}`}
        >
          상품 생성하기
        </button>
      </div>
    </div>
  );

  const renderBasicInfo = () => (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-right-4 duration-500 pb-32">
      <Stepper current={RegistrationStep.BASIC_INFO} />
      <div className="bg-white rounded-[64px] p-20 shadow-2xl border border-gray-100 space-y-24">
        {/* 01. 상품 명칭 */}
        <section className="space-y-6">
          <label className="text-[14px] font-black text-[#6c33e8] uppercase tracking-widest flex items-center gap-2">
            <span className="w-1 h-1 bg-[#6c33e8] rounded-full"></span> 01. 상품 기본 명칭
          </label>
          <input 
            ref={nameRef}
            type="text" 
            value={basicInfo.name} 
            onChange={(e) => setBasicInfo({...basicInfo, name: e.target.value})} 
            placeholder="고객에게 노출될 상품명을 입력하세요" 
            className="w-full px-12 py-12 bg-[#f8f9fc] border-none rounded-[40px] text-4xl font-black focus:ring-4 focus:ring-[#6c33e8]/5 transition-all placeholder:text-gray-200" 
          />
        </section>

        {/* 02. 이용 기간 및 요일 */}
        <section className="space-y-10">
          <label className="text-[14px] font-black text-[#6c33e8] uppercase tracking-widest flex items-center gap-2">
            <span className="w-1 h-1 bg-[#6c33e8] rounded-full"></span> 02. 이용 가능 기간 및 요일
          </label>
          <div className="flex items-center gap-6">
            <div className="flex-1 flex gap-2">
              <div className="flex-[2] space-y-2">
                <p className="text-[10px] font-black text-gray-400 ml-4">이용 시작일</p>
                <div className="relative group overflow-hidden rounded-[24px]">
                  <input 
                    ref={useStartRef}
                    type="date" 
                    value={basicInfo.useStart} 
                    onChange={(e) => setBasicInfo({...basicInfo, useStart: e.target.value})} 
                    className="w-full pl-8 pr-14 py-6 bg-[#f8f9fc] rounded-[24px] font-black border-none text-xl focus:ring-4 focus:ring-[#6c33e8]/5 transition-all" 
                  />
                  <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 group-hover:text-[#6c33e8] transition-colors pointer-events-none z-0" size={20} />
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <p className="text-[10px] font-black text-gray-400 ml-4">시작 시간</p>
                <div className="relative group overflow-hidden rounded-[24px]">
                  <input 
                    type="time" 
                    value={basicInfo.useStartTime} 
                    onChange={(e) => setBasicInfo({...basicInfo, useStartTime: e.target.value})} 
                    className="w-full pl-8 pr-14 py-6 bg-[#f8f9fc] rounded-[24px] font-black border-none text-xl focus:ring-4 focus:ring-[#6c33e8]/5 transition-all" 
                  />
                  <Clock className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 group-hover:text-[#6c33e8] transition-colors pointer-events-none z-0" size={20} />
                </div>
              </div>
            </div>
            <div className="w-8 h-[2px] bg-gray-100 mt-6 shrink-0" />
            <div className="flex-1 flex gap-2">
              <div className="flex-[2] space-y-2">
                <p className="text-[10px] font-black text-gray-400 ml-4">이용 종료일</p>
                <div className="relative group overflow-hidden rounded-[24px]">
                  <input 
                    type="date" 
                    value={basicInfo.useEnd} 
                    onChange={(e) => setBasicInfo({...basicInfo, useEnd: e.target.value})} 
                    className="w-full pl-8 pr-14 py-6 bg-[#f8f9fc] rounded-[24px] font-black border-none text-xl focus:ring-4 focus:ring-[#6c33e8]/5 transition-all" 
                  />
                  <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 group-hover:text-[#6c33e8] transition-colors pointer-events-none z-0" size={20} />
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <p className="text-[10px] font-black text-gray-400 ml-4">종료 시간</p>
                <div className="relative group overflow-hidden rounded-[24px]">
                  <input 
                    type="time" 
                    value={basicInfo.useEndTime} 
                    onChange={(e) => setBasicInfo({...basicInfo, useEndTime: e.target.value})} 
                    className="w-full pl-8 pr-14 py-6 bg-[#f8f9fc] rounded-[24px] font-black border-none text-xl focus:ring-4 focus:ring-[#6c33e8]/5 transition-all" 
                  />
                  <Clock className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 group-hover:text-[#6c33e8] transition-colors pointer-events-none z-0" size={20} />
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4 pt-4"><p className="text-[11px] font-black text-gray-400 ml-4 uppercase tracking-tighter">운영 요일 설정</p><div className="flex gap-3">{['월', '화', '수', '목', '금', '토', '일'].map((day, idx) => { const keys=['mon','tue','wed','thu','fri','sat','sun']; const key=keys[idx]; const active=basicInfo.days[key as keyof typeof basicInfo.days]; return <button key={day} onClick={()=>handleDayToggle(key)} className={`flex-1 py-6 rounded-2xl font-black text-lg transition-all border-2 ${active?'bg-[#6c33e8] border-[#6c33e8] text-white shadow-xl shadow-purple-100':'bg-[#f1f1f4] border-[#f1f1f4] text-gray-300 hover:border-gray-200'}`}>{day}</button>})}</div></div>
        </section>
      </div>
      <div className="flex justify-center gap-10 pt-16">
        <button onClick={() => setStep(RegistrationStep.TYPE_SELECT)} className="px-20 py-8 rounded-[32px] bg-[#e6e8f0] text-gray-600 font-black text-2xl hover:bg-gray-300 transition-all">이전 단계</button>
        <button onClick={() => { if (validateBasicInfo()) setStep(RegistrationStep.TICKET_PRICE); }} className="px-20 py-8 rounded-[32px] bg-[#6c33e8] text-white font-black text-2xl shadow-2xl shadow-purple-200 hover:bg-[#5a28c4] transition-all">기본 정보 저장 및 다음</button>
      </div>
    </div>
  );

  const renderTicketPrice = () => (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-right-4 duration-500 pb-32">
      <Stepper current={RegistrationStep.TICKET_PRICE} />
      <div className="bg-white rounded-[64px] shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
        <div className="p-20 pb-12 flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-gray-50">
          <div className="space-y-3">
            <h3 className="text-4xl font-black text-gray-900 tracking-tight">상품 권종 및 가격 설정</h3>
            <p className="text-gray-400 font-bold text-lg">판매하실 권종의 상세 가격과 노출 채널을 설정해 주세요.</p>
          </div>
          <button onClick={() => openTicketModal()} className="flex items-center gap-3 bg-[#6c33e8] text-white px-10 py-6 rounded-[32px] font-black text-xl hover:bg-[#5a28c4] transition-all shadow-2xl shadow-purple-200 active:scale-95"><Plus size={28} /> 권종 등록하기</button>
        </div>
        <div className="px-20 py-12 min-h-[400px]">
          {tickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 bg-[#fbfbfc] rounded-[56px] border-4 border-dashed border-gray-50/50">
              <div className="w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center text-gray-100 mb-8"><AlertCircle size={48} /></div>
              <p className="text-2xl font-black text-gray-200 tracking-tight">아직 등록된 권종이 없습니다.</p>
              <p className="text-gray-400 font-bold mt-3">첫 번째 권종을 등록하여 판매를 시작해 보세요.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {tickets.map((ticket) => (
                <div key={ticket.id} className="bg-white border-[3px] rounded-[40px] p-10 flex items-center justify-between transition-all border-gray-50 hover:border-[#6c33e8] shadow-sm hover:shadow-2xl">
                  <div className="flex items-center gap-10">
                    <div className="w-20 h-20 rounded-[28px] bg-purple-50 text-[#6c33e8] flex items-center justify-center shadow-inner"><Store size={36} /></div>
                    <div>
                      <h4 className="text-2xl font-black text-gray-900 tracking-tight">{ticket.name}</h4>
                      <div className="flex items-center gap-6"><span className="text-3xl font-black text-[#6c33e8]">{parseInt(ticket.salePrice || '0').toLocaleString()}원</span></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button onClick={() => openTicketModal(ticket)} className="w-16 h-16 rounded-[24px] bg-white border border-gray-100 text-gray-400 flex items-center justify-center hover:bg-purple-50 hover:text-[#6c33e8] shadow-sm transition-all"><Edit3 size={24} /></button>
                    <button onClick={() => deleteTicket(ticket.id)} className="w-16 h-16 rounded-[24px] bg-white border border-gray-100 text-gray-400 flex items-center justify-center hover:bg-red-50 hover:text-red-500 shadow-sm transition-all"><Trash2 size={24} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex justify-center gap-10 pt-8">
        <button onClick={() => setStep(RegistrationStep.BASIC_INFO)} className="px-20 py-8 rounded-[32px] bg-[#e6e8f0] text-gray-600 font-black text-2xl hover:bg-gray-300 transition-all active:scale-95">이전 단계</button>
        <button onClick={() => setStep(RegistrationStep.OTHER_OPTIONS)} className="px-20 py-8 rounded-[32px] bg-[#6c33e8] text-white font-black text-2xl shadow-2xl shadow-purple-200 hover:bg-[#5a28c4] transition-all active:scale-95">권종 정보 저장 및 다음</button>
      </div>

      {isTicketModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-[700px] rounded-[64px] overflow-hidden shadow-2xl animate-in zoom-in-95 border border-white/10 flex flex-col max-h-[95vh]">
            {/* Header */}
            <div className="px-16 py-12 bg-white flex justify-between items-center shrink-0">
              <div>
                <h4 className="text-3xl font-black text-gray-900 leading-tight">{editingTicket ? '권종 정보 수정' : '새로운 권종 등록'}</h4>
                <p className="text-[12px] font-black text-gray-300 uppercase tracking-[0.2em] mt-1">Ticket Specification</p>
              </div>
              <button onClick={() => setIsTicketModalOpen(false)} className="w-12 h-12 rounded-full bg-gray-50 shadow-sm flex items-center justify-center text-gray-400 hover:text-black hover:bg-white transition-all active:scale-90"><X size={28} /></button>
            </div>
            
            <div className="px-16 pb-16 space-y-10 overflow-y-auto custom-scrollbar flex-1">
              {/* 권종명 */}
              <div className="space-y-3">
                <label className="text-[12px] font-black text-gray-400 uppercase tracking-widest ml-4">권종명 (필수)</label>
                <input type="text" value={ticketForm.name} onChange={(e) => setTicketForm({...ticketForm, name: e.target.value})} placeholder="예: 성인(대인) 종일권" className="w-full px-10 py-7 bg-[#f8f9fc] border-none rounded-[32px] font-black text-2xl focus:ring-8 focus:ring-[#6c33e8]/5 placeholder:text-gray-200" />
              </div>

              {/* 가격 */}
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[12px] font-black text-gray-400 uppercase tracking-widest ml-4">판매 가격 (필수)</label>
                  <div className="relative flex items-center group">
                    <input type="number" value={ticketForm.salePrice} onChange={(e) => setTicketForm({...ticketForm, salePrice: e.target.value})} className="w-full pl-10 pr-16 py-7 bg-[#f8f9fc] border-none rounded-[32px] font-black text-3xl text-[#6c33e8] focus:ring-8 focus:ring-[#6c33e8]/5 transition-all" />
                    <span className="absolute right-10 font-black text-gray-200 text-xl group-focus-within:text-[#6c33e8]">원</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[12px] font-black text-gray-400 uppercase tracking-widest ml-4">정가 (기준가)</label>
                  <div className="relative flex items-center group">
                    <input type="number" value={ticketForm.originalPrice} onChange={(e) => setTicketForm({...ticketForm, originalPrice: e.target.value})} className="w-full pl-10 pr-16 py-7 bg-[#f8f9fc] border-none rounded-[32px] font-black text-3xl text-gray-300 focus:ring-8 focus:ring-[#6c33e8]/5 transition-all" />
                    <span className="absolute right-10 font-black text-gray-200 text-xl">원</span>
                  </div>
                </div>
              </div>

              {/* 판매 노출 채널 */}
              <div className="space-y-4 pt-2">
                <label className="text-[12px] font-black text-gray-400 uppercase tracking-widest ml-4">판매 노출 채널</label>
                <div className="flex gap-3">
                  {[
                    { id: 'ONLINE', label: '온라인 전용', icon: <Globe size={18} /> },
                    { id: 'KIOSK', label: '키오스크 전용', icon: <Monitor size={18} /> },
                    { id: 'FIELD', label: '현장 창구', icon: <Store size={18} /> }
                  ].map((ch) => (
                    <button 
                      key={ch.id} 
                      onClick={() => { 
                        const newChannels = ticketForm.channels.includes(ch.id) ? ticketForm.channels.filter(c => c !== ch.id) : [...ticketForm.channels, ch.id]; 
                        setTicketForm({...ticketForm, channels: newChannels}); 
                      }} 
                      className={`flex-1 flex items-center justify-center gap-2 py-5 rounded-[24px] font-black text-[14px] border-2 transition-all ${
                        ticketForm.channels.includes(ch.id) 
                          ? 'bg-gray-900 border-gray-900 text-white shadow-xl' 
                          : 'bg-white border-gray-50 text-gray-400 hover:border-gray-200'
                      }`}
                    >
                      {ch.icon} {ch.label}
                    </button>
                  ))}
                </div>
                <div className="bg-blue-50/50 border border-blue-100 rounded-[20px] p-5 flex items-center gap-3">
                  <Info size={18} className="text-blue-500 shrink-0" />
                  <p className="text-[13px] font-bold text-blue-600">권종 등록 시 관리자 예매 등록은 항상 가능합니다.</p>
                </div>
              </div>

              {/* Grid Settings */}
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gray-50">
                {/* Left: Mandatory */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between px-2">
                    <label className="text-[12px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                      <CheckSquare size={16} /> 필수 권종 여부
                    </label>
                    <button 
                      onClick={() => setTicketForm({...ticketForm, isMandatory: !ticketForm.isMandatory})}
                      className={`w-14 h-7 rounded-full p-1 flex items-center transition-all ${ticketForm.isMandatory ? 'bg-[#6c33e8] justify-end' : 'bg-gray-200 justify-start'}`}
                    >
                      <div className="w-5 h-5 bg-white rounded-full shadow-sm" />
                    </button>
                  </div>
                  <div className="bg-[#f8f9fc] p-6 rounded-[32px] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-black text-gray-500">주문당 최소 수량</span>
                      <div className="flex items-center gap-2">
                        <input type="number" value={ticketForm.minQty} onChange={(e)=>setTicketForm({...ticketForm, minQty: e.target.value})} className="w-16 bg-white border border-gray-100 rounded-xl px-2 py-2 text-center font-black text-[#6c33e8]" />
                        <span className="text-xs font-bold text-gray-400">매</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-black text-gray-500">주문당 최대 수량</span>
                      <div className="flex items-center gap-2">
                        <input type="number" value={ticketForm.maxQty} onChange={(e)=>setTicketForm({...ticketForm, maxQty: e.target.value})} className="w-16 bg-white border border-gray-100 rounded-xl px-2 py-2 text-center font-black text-[#6c33e8]" />
                        <span className="text-xs font-bold text-gray-400">매</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Multi-use */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between px-2">
                    <label className="text-[12px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                      <Repeat size={16} /> 다회권 사용 설정
                    </label>
                    <button 
                      onClick={() => setTicketForm({...ticketForm, isMultiUse: !ticketForm.isMultiUse})}
                      className={`w-14 h-7 rounded-full p-1 flex items-center transition-all ${ticketForm.isMultiUse ? 'bg-[#6c33e8] justify-end' : 'bg-gray-200 justify-start'}`}
                    >
                      <div className="w-5 h-5 bg-white rounded-full shadow-sm" />
                    </button>
                  </div>
                  <div className="bg-[#f8f9fc] p-6 rounded-[32px] space-y-4 h-full min-h-[110px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-black text-gray-500">최대 사용 가능 횟수</span>
                      <div className="flex items-center gap-2">
                        <input type="number" value={ticketForm.maxUsage} onChange={(e)=>setTicketForm({...ticketForm, maxUsage: e.target.value})} className="w-16 bg-white border border-gray-100 rounded-xl px-2 py-2 text-center font-black text-[#6c33e8]" />
                        <span className="text-xs font-bold text-gray-400">회</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-gray-300 font-bold leading-tight mt-auto text-right">* 다회권 사용 시 검표 마다 잔여 횟수가 차감됩니다.</p>
                  </div>
                </div>
              </div>

              {/* 상세 설명 */}
              <div className="space-y-3 pt-4">
                <label className="text-[12px] font-black text-gray-400 uppercase tracking-widest ml-4">권종 상세 설명 (선택)</label>
                <textarea value={ticketForm.description} onChange={(e) => setTicketForm({...ticketForm, description: e.target.value})} placeholder="권종에 따른 혜택이나 이용 수칙 등을 입력하세요." className="w-full px-10 py-8 bg-[#f8f9fc] border-none rounded-[40px] font-bold text-lg h-32 resize-none leading-relaxed placeholder:text-gray-200 focus:ring-8 focus:ring-[#6c33e8]/5 transition-all" />
              </div>
            </div>

            {/* Footer */}
            <div className="p-16 bg-white flex gap-6 border-t border-gray-50 shrink-0">
              <button onClick={() => setIsTicketModalOpen(false)} className="flex-1 py-8 bg-white border-2 border-gray-200 text-gray-500 rounded-[32px] font-black text-xl hover:bg-gray-50 transition-all shadow-sm">취소 및 나가기</button>
              <button onClick={saveTicket} className="flex-[2] py-8 bg-[#6c33e8] text-white rounded-[32px] font-black text-2xl shadow-2xl shadow-purple-100 hover:bg-[#5a28c4] transition-all">설정 내용 저장하기</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderAfterSave = (currentStep: RegistrationStep) => (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-right-4 duration-500 pb-32">
      <Stepper current={currentStep} />
      <div className="bg-white rounded-[64px] p-24 shadow-2xl border border-gray-100 flex flex-col items-center text-center space-y-12">
        <div className="w-32 h-32 rounded-[40px] bg-purple-50 flex items-center justify-center text-[#6c33e8] shadow-inner border border-purple-100"><Check size={64} strokeWidth={4} /></div>
        <div className="space-y-4"><h3 className="text-5xl font-black text-gray-900 tracking-tight">모든 설정 완료</h3><p className="text-gray-400 font-medium text-2xl leading-relaxed">입력하신 정보가 시스템에 안전하게 반영되었습니다.</p></div>
        <button onClick={onCancel} className="px-20 py-8 bg-gray-900 text-white rounded-[32px] font-black text-2xl hover:scale-105 hover:bg-black transition-all shadow-2xl">상품 목록 확인하기</button>
      </div>
    </div>
  );

  return (
    <div className="py-16 px-6 overflow-x-hidden">
      {step === RegistrationStep.TYPE_SELECT && renderTypeSelection()}
      {step === RegistrationStep.BASIC_INFO && renderBasicInfo()}
      {step === RegistrationStep.TICKET_PRICE && renderTicketPrice()}
      {step === RegistrationStep.OTHER_OPTIONS && renderAfterSave(step)}
    </div>
  );
};

export default ProductForm;
