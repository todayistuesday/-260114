
import React, { useState, useMemo, useEffect } from 'react';
import { ProductType } from '../types';
import { 
  Plus, 
  Search, 
  X, 
  UserPlus, 
  CreditCard, 
  Calendar, 
  Clock, 
  Minus, 
  Tag, 
  Banknote,
  FileSpreadsheet,
  ExternalLink,
  AlertCircle
} from 'lucide-react';

interface ProductListProps {
  type: ProductType;
  label: string;
  onRegister: () => void;
}

const ProductList: React.FC<ProductListProps> = ({ label, onRegister }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  
  // 검색 및 필터 상태
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // 관리자 예약 폼 상태
  const [reserveDate, setReserveDate] = useState('');
  const [reserveTime, setReserveTime] = useState('');
  const [counts, setCounts] = useState({ adult: 1, child: 0 });
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'BANK' | 'RESERVE'>('CARD');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');

  // 샘플 데이터 (표준 관리 데이터)
  const [products, setProducts] = useState([
    { 
      id: 'GDHGSQsi', 
      name: `2024 하계 시즌 일반 입장권`, 
      type: 'PERIOD',
      price: 20000,
      usePeriod: '2024.03.15 ~ 2030.12.31',
      salesPeriod: '2024.03.09 ~ 2030.12.31',
      salesEndAt: '2030-12-31',
      isOn: true,
    },
    { 
      id: 'GD24-TIME', 
      name: `날짜지정 야간 패키지 (시간선택)`, 
      type: 'DATE_TIME',
      price: 35000,
      usePeriod: '2024.05.01 ~ 2024.08.31',
      salesPeriod: '2024.04.15 ~ 2024.08.31',
      salesEndAt: '2024-08-31',
      isOn: true,
      stock: { '14:00': 15, '16:00': 4, '18:00': 0 }
    },
    { 
      id: 'GD-EXPIRED', 
      name: `[종료] 2023 윈터 얼리버드`, 
      type: 'PERIOD',
      price: 15000,
      usePeriod: '2023.11.01 ~ 2023.12.31',
      salesPeriod: '2023.10.01 ~ 2023.12.25',
      salesEndAt: '2023-12-25',
      isOn: false,
    }
  ]);

  // 무통장 입금 가능 여부 체크 (오늘 기준 이용일 5일 전)
  const isBankAvailable = useMemo(() => {
    if (!selectedProduct) return true;
    if (selectedProduct.type !== 'DATE_TIME' || !reserveDate) return true;
    
    const targetDate = new Date(reserveDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays >= 5;
  }, [selectedProduct, reserveDate]);

  // 무통장 입금이 불가능해지면 결제수단 자동 변경
  useEffect(() => {
    if (paymentMethod === 'BANK' && !isBankAvailable) {
      setPaymentMethod('CARD');
    }
  }, [isBankAvailable, paymentMethod]);

  const toggleProductStatus = (id: string) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        if (new Date() > new Date(p.salesEndAt)) return p;
        return { ...p, isOn: !p.isOn };
      }
      return p;
    }));
  };

  const getProductStatus = (product: any) => {
    const isExpired = new Date() > new Date(product.salesEndAt);
    if (isExpired) return 'ENDED';
    return product.isOn ? 'ON' : 'OFF';
  };

  const handleAdminReserveOpen = (product: any) => {
    setSelectedProduct(product);
    setPaymentMethod('CARD');
    setDiscount(0);
    setCounts({ adult: 1, child: 0 });
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    
    // 날짜 초기값 설정 (오늘로부터 7일 뒤 추천)
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 7);
    setReserveDate(defaultDate.toISOString().split('T')[0]);
    setReserveTime('14:00');
    
    setIsModalOpen(true);
  };

  const totalPrice = useMemo(() => {
    const adultPrice = counts.adult * (selectedProduct?.price || 0);
    const childPrice = counts.child * ((selectedProduct?.price || 0) * 0.7); // 소인 30% 할인 가정
    const base = adultPrice + childPrice;
    return Math.max(0, base - discount);
  }, [counts, discount, selectedProduct]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#6c33e8]"></span>
            <span className="text-[11px] font-black text-[#6c33e8] uppercase tracking-[0.2em]">Product Management System</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">{label} 관리</h1>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 bg-white text-gray-600 px-6 py-3 rounded-xl font-black text-sm border border-gray-200 hover:bg-gray-50 transition-all shadow-sm">
             <FileSpreadsheet size={18} className="text-green-600" />
             전체 엑셀 다운로드
           </button>
           <button 
            onClick={onRegister}
            className="flex items-center gap-2 bg-[#6c33e8] text-white px-8 py-3 rounded-xl font-black text-sm hover:bg-[#5a28c4] transition-all shadow-xl shadow-purple-100 active:scale-95"
          >
            <Plus size={20} />
            신규 상품 등록
          </button>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="상품명 또는 상품코드를 입력하세요..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#6c33e8]/10 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-black text-gray-400 uppercase tracking-widest whitespace-nowrap ml-2">판매 상태:</span>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-gray-50 border-none rounded-2xl px-6 py-3.5 text-sm font-black text-gray-700 min-w-[140px] appearance-none cursor-pointer focus:ring-2 focus:ring-[#6c33e8]/10"
          >
            <option value="ALL">전체 상태</option>
            <option value="ON">판매 중</option>
            <option value="OFF">판매 중단</option>
            <option value="ENDED">판매 종료</option>
          </select>
        </div>
        <button className="w-full md:w-auto bg-gray-900 text-white px-8 py-3.5 rounded-2xl font-black text-sm hover:bg-black transition-all">
          조회하기
        </button>
      </div>

      {/* Bible Table */}
      <div className="bg-white rounded-[32px] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50 text-[11px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
              <th className="px-8 py-5 text-center w-40 whitespace-nowrap">상품 코드</th>
              <th className="px-8 py-5 text-center w-40 whitespace-nowrap">관리자 예매</th>
              <th className="px-8 py-5">상품명</th>
              <th className="px-8 py-5 text-center">이용 기간</th>
              <th className="px-8 py-5 text-center">판매 기간</th>
              <th className="px-8 py-5 text-center w-40">판매 상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.map((product) => {
              const status = getProductStatus(product);
              return (
                <tr key={product.id} className="group hover:bg-gray-50/30 transition-all">
                  <td className="px-8 py-7 text-center">
                    <div className="relative group/tooltip inline-block">
                      <a 
                        href={`https://market-front.example.com/ticket/${product.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 px-4 py-2.5 font-mono text-[13px] text-blue-600 font-bold rounded-2xl transition-all hover:bg-blue-50 hover:scale-105 hover:underline"
                      >
                        {product.id}
                        <ExternalLink size={14} className="opacity-70" />
                      </a>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 bg-gray-900 text-white text-[11px] font-black rounded-xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all whitespace-nowrap z-50 shadow-2xl pointer-events-none">
                        예매페이지로 이동
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-gray-900"></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-7">
                    <button 
                      onClick={() => handleAdminReserveOpen(product)}
                      className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-[11px] font-black hover:border-[#6c33e8] hover:text-[#6c33e8] transition-all shadow-sm active:scale-95"
                    >
                      <UserPlus size={12} />
                      관리 예약
                    </button>
                  </td>
                  <td className="px-8 py-7 font-black text-gray-900 text-sm">
                    {product.name}
                  </td>
                  <td className="px-8 py-7 text-center">
                    <span className="text-[12px] font-bold text-gray-500 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg whitespace-nowrap">
                      {product.usePeriod}
                    </span>
                  </td>
                  <td className="px-8 py-7 text-center">
                    <span className="text-[12px] font-bold text-gray-500 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg whitespace-nowrap">
                      {product.salesPeriod}
                    </span>
                  </td>
                  <td className="px-8 py-7 text-center">
                    <div className="flex flex-col items-center gap-1.5">
                      {status === 'ENDED' ? (
                        <div className="px-4 py-1.5 bg-red-50 text-red-600 rounded-full font-black text-[10px] border border-red-100">판매 종료</div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span className={`text-[10px] font-black min-w-[32px] ${product.isOn ? 'text-green-600' : 'text-gray-400'}`}>
                            {product.isOn ? '판매 중' : '중단'}
                          </span>
                          <button 
                            onClick={() => toggleProductStatus(product.id)}
                            className={`w-10 h-5 rounded-full p-1 transition-all flex items-center ${product.isOn ? 'bg-green-500 justify-end' : 'bg-gray-200 justify-start'}`}
                          >
                            <div className="w-3.5 h-3.5 bg-white rounded-full shadow-sm" />
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Admin Reserve Modal (High-End UX) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in-95 max-h-[92vh] flex flex-col border border-white/20">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 flex-shrink-0">
              <div>
                <h3 className="text-2xl font-black text-gray-900">관리자 예약 등록</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black ${selectedProduct?.type === 'DATE_TIME' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                    {selectedProduct?.type === 'DATE_TIME' ? '날짜/시간 선택형' : '일반 기간형'}
                  </span>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-tight">{selectedProduct?.name}</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 hover:text-black transition-all">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar">
              {/* 1. 예약자 정보 입력 (필수/선택 구분) */}
              <section className="space-y-4">
                <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6c33e8]"></span> 01. 예약자 기본 정보
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 ml-2">이름 (필수)</label>
                    <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="성함을 입력하세요" className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#6c33e8]/20" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 ml-2">휴대폰 번호 (필수)</label>
                    <input type="text" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="010-0000-0000" className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#6c33e8]/20" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 ml-2">이메일 주소 (선택)</label>
                  <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="example@email.com" className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#6c33e8]/20" />
                </div>
              </section>

              {/* 2. 날짜/시간 선택 (유형에 따라 노출) */}
              {selectedProduct?.type === 'DATE_TIME' && (
                <section className="space-y-4 animate-in slide-in-from-top-4">
                  <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> 02. 이용 일정 및 재고 확인
                  </div>
                  <div className="grid grid-cols-2 gap-4 bg-blue-50/30 p-6 rounded-[28px] border border-blue-50">
                    <div className="space-y-2">
                      <p className="text-[11px] font-black text-blue-600 flex items-center gap-1.5">
                        <Calendar size={12} /> 이용 일자 선택
                      </p>
                      <input 
                        type="date" 
                        value={reserveDate} 
                        onChange={(e) => setReserveDate(e.target.value)} 
                        className="w-full px-4 py-3 bg-white border border-blue-100 rounded-xl text-sm font-bold shadow-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[11px] font-black text-blue-600 flex items-center gap-1.5">
                        <Clock size={12} /> 회차 선택 및 잔여 재고
                      </p>
                      <select 
                        value={reserveTime} 
                        onChange={(e) => setReserveTime(e.target.value)} 
                        className="w-full px-4 py-3 bg-white border border-blue-100 rounded-xl text-sm font-bold shadow-sm appearance-none"
                      >
                        <option value="14:00">14:00 (잔여: {selectedProduct.stock['14:00']}매)</option>
                        <option value="16:00">16:00 (잔여: {selectedProduct.stock['16:00']}매)</option>
                        <option value="18:00" disabled>18:00 (매진)</option>
                      </select>
                    </div>
                  </div>
                </section>
              )}

              {/* 3. 권종 및 할인 (수량 제어) */}
              <section className="space-y-4">
                <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6c33e8]"></span> {selectedProduct?.type === 'DATE_TIME' ? '03' : '02'}. 권종 및 추가 할인
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-gray-200 transition-all">
                    <div>
                      <p className="font-black text-gray-900">대인 입장권</p>
                      <p className="text-[11px] text-gray-400 font-bold mt-0.5">{selectedProduct?.price.toLocaleString()}원</p>
                    </div>
                    <div className="flex items-center gap-4 bg-white px-3 py-2 rounded-2xl border border-gray-100 shadow-sm">
                      <button onClick={() => setCounts(c => ({...c, adult: Math.max(0, c.adult-1)}))} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-black transition-colors"><Minus size={16} /></button>
                      <span className="w-6 text-center font-black text-lg">{counts.adult}</span>
                      <button onClick={() => setCounts(c => ({...c, adult: c.adult+1}))} className="w-8 h-8 flex items-center justify-center text-[#6c33e8] hover:scale-110 transition-all"><Plus size={16} /></button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-gray-200 transition-all">
                    <div>
                      <p className="font-black text-gray-900">소인 입장권 (30% 할인)</p>
                      <p className="text-[11px] text-gray-400 font-bold mt-0.5">{(selectedProduct?.price * 0.7).toLocaleString()}원</p>
                    </div>
                    <div className="flex items-center gap-4 bg-white px-3 py-2 rounded-2xl border border-gray-100 shadow-sm">
                      <button onClick={() => setCounts(c => ({...c, child: Math.max(0, c.child-1)}))} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-black transition-colors"><Minus size={16} /></button>
                      <span className="w-6 text-center font-black text-lg">{counts.child}</span>
                      <button onClick={() => setCounts(c => ({...c, child: c.child+1}))} className="w-8 h-8 flex items-center justify-center text-[#6c33e8] hover:scale-110 transition-all"><Plus size={16} /></button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-6 bg-purple-50 rounded-3xl border border-purple-100 group">
                    <Tag className="text-[#6c33e8] group-hover:rotate-12 transition-transform" size={20} />
                    <span className="text-sm font-bold text-[#6c33e8] flex-shrink-0">관리자 임의 할인</span>
                    <input 
                      type="number" 
                      value={discount} 
                      onChange={(e) => setDiscount(Number(e.target.value))} 
                      placeholder="금액 입력" 
                      className="flex-1 bg-transparent border-none text-right font-black text-2xl text-[#6c33e8] focus:ring-0 placeholder:text-purple-200" 
                    />
                    <span className="text-sm font-bold text-[#6c33e8]">원</span>
                  </div>
                </div>
              </section>

              {/* 4. 결제 수단 및 상태 (무통장 입금 조건부 비활성) */}
              <section className="space-y-4">
                <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6c33e8]"></span> {selectedProduct?.type === 'DATE_TIME' ? '04' : '03'}. 결제 수단 및 예약 상태
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <button 
                    onClick={() => setPaymentMethod('CARD')} 
                    className={`py-4 rounded-3xl font-black text-[13px] flex flex-col items-center gap-2 transition-all border-2 ${paymentMethod === 'CARD' ? 'bg-gray-900 text-white border-gray-900 shadow-xl' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'}`}
                  >
                    <CreditCard size={20} /> 신용카드
                  </button>
                  <div className="relative group/btn">
                    <button 
                      disabled={!isBankAvailable}
                      onClick={() => setPaymentMethod('BANK')} 
                      className={`w-full py-4 rounded-3xl font-black text-[13px] flex flex-col items-center gap-2 transition-all border-2 ${!isBankAvailable ? 'bg-gray-50 text-gray-200 border-gray-50 cursor-not-allowed' : paymentMethod === 'BANK' ? 'bg-gray-900 text-white border-gray-900 shadow-xl' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'}`}
                    >
                      <Banknote size={20} /> 무통장 입금
                    </button>
                    {!isBankAvailable && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-red-600 text-white text-[10px] font-black rounded-lg opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap z-50">
                        이용일 5일 전까지만 가능합니다.
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => setPaymentMethod('RESERVE')} 
                    className={`py-4 rounded-3xl font-black text-[13px] flex flex-col items-center gap-2 transition-all border-2 ${paymentMethod === 'RESERVE' ? 'bg-[#6c33e8] text-white border-[#6c33e8] shadow-xl shadow-purple-200' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'}`}
                  >
                    <Clock size={20} /> 예약만 등록
                  </button>
                </div>
                {paymentMethod === 'RESERVE' && (
                  <div className="flex items-center gap-2 p-4 bg-purple-50 rounded-2xl animate-in slide-in-from-top-2">
                    <AlertCircle size={16} className="text-[#6c33e8]" />
                    <p className="text-[11px] font-bold text-[#6c33e8]">지불이 완료되지 않은 '미결제 예약' 상태로 등록됩니다.</p>
                  </div>
                )}
              </section>
            </div>

            {/* Footer Calculation */}
            <div className="p-10 bg-gray-900 flex-shrink-0 flex items-center justify-between border-t border-white/10">
              <div className="space-y-1">
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Final Estimated Total</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white leading-none">{totalPrice.toLocaleString()}</span>
                  <span className="text-white font-bold text-lg">원</span>
                </div>
              </div>
              <button 
                onClick={() => { 
                  if(!customerName || !customerPhone) {
                    alert('필수 정보를 모두 입력해주세요.');
                    return;
                  }
                  alert('성공적으로 등록되었습니다.'); 
                  setIsModalOpen(false); 
                }} 
                className="bg-[#6c33e8] text-white px-12 py-5 rounded-[24px] font-black text-xl shadow-2xl shadow-purple-900/50 hover:bg-[#5a28c4] transition-all active:scale-95"
              >
                {paymentMethod === 'RESERVE' ? '예약 등록 완료' : '결제 및 등록 완료'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
