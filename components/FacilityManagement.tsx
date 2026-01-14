
import React, { useState, useEffect } from 'react';
import { Monitor, ShieldCheck, Plus, History, PlayCircle } from 'lucide-react';

interface FacilityManagementProps {
  activeMenu: string;
  label: string;
}

const FACILITY_DATA = {
  ticketing: [
    { id: 'FAC_TICKET', category: 'TICKET', name: '매표소', count: '4개소', status: 'normal', icon: '🎫', desc: '현장 발권 및 환불 처리' },
    { id: 'FAC_WINDOW', category: 'TICKET', name: 'POS 창구', count: '12번 창구', status: 'normal', icon: '💁', desc: '대면 서비스 및 안내' },
    { id: 'FAC_KIOSK', category: 'TICKET', name: '키오스크', count: '24대 운영', status: 'warning', icon: '🖥️', desc: '무인 발권 및 예약 확인' },
    { id: 'INSPECT_STATION', category: 'TICKET', name: '검표소', count: '6개 게이트', status: 'normal', icon: '✅', desc: '입장 확인 및 QR 스캔' },
    { id: 'FAC_MD_SHOP', category: 'RETAIL', name: 'MD 샵', count: '3개 매장', status: 'normal', icon: '🎁', desc: '굿즈 및 기념품 판매' },
    { id: 'FAC_FNB_SHOP', category: 'RETAIL', name: 'F&B 샵', count: '8개 매장', status: 'normal', icon: '🍔', desc: '식음료 및 카페 시설' }
  ],
  attraction: [
    { id: 'OP_ATTR_1', name: 'T-익스프레스', count: '대기 45분', status: 'normal', icon: '🎢', desc: '파크 대표 우든 코스터' },
    { id: 'OP_ATTR_2', name: '자이로드롭', count: '대기 15분', status: 'normal', icon: '🏗️', desc: '70m 상공 자유낙하' },
    { id: 'OP_ATTR_3', name: '아틀란티스', count: '운영 중단', status: 'error', icon: '🌊', desc: '안전 점검 진행중' },
    { id: 'OP_ATTR_4', name: '회전목마', count: '대기 5분', status: 'normal', icon: '🎠', desc: '클래식 가족 어트랙션' },
    { id: 'OP_ATTR_5', name: '후룸라이드', count: '대기 30분', status: 'normal', icon: '🛶', desc: '시원한 급류 타기 체험' }
  ],
  signage: [
    { id: 'OP_SIGN_1', name: '메인게이트 DID', count: '정상 송출', status: 'normal', icon: '📺', desc: '입구 대형 안내 스크린' },
    { id: 'OP_SIGN_2', name: '광장 키오스크 DID', count: '네트워크 오류', status: 'error', icon: '📺', desc: '중앙 대기시간 안내판' }
  ],
  waiting: [
    { id: 'OP_WAIT_1', name: '스마트 줄서기', count: '운영 중', status: 'normal', icon: '⏳', desc: '모바일 앱 예약 시스템' },
    { id: 'OP_WAIT_2', name: '현장 순번 대기기', count: '점검 중', status: 'warning', icon: '📟', desc: '번호표 출력 장치' }
  ]
};

const FacilityManagement: React.FC<FacilityManagementProps> = ({ activeMenu, label }) => {
  const isAttractionView = activeMenu === 'FAC_ATTR_MGMT';
  const [activeTab, setActiveTab] = useState(isAttractionView ? 'ATTR' : 'INFRA_TICKET');

  useEffect(() => {
    setActiveTab(isAttractionView ? 'ATTR' : 'INFRA_TICKET');
  }, [activeMenu]);

  let currentFacilities: any[] = [];
  if (isAttractionView) {
    if (activeTab === 'ATTR') currentFacilities = FACILITY_DATA.attraction;
    else if (activeTab === 'SIGN') currentFacilities = FACILITY_DATA.signage;
    else if (activeTab === 'WAIT') currentFacilities = FACILITY_DATA.waiting;
    else currentFacilities = FACILITY_DATA.attraction;
  } else {
    if (activeTab === 'INFRA_RETAIL') currentFacilities = FACILITY_DATA.ticketing.filter(f => f.category === 'RETAIL');
    else currentFacilities = FACILITY_DATA.ticketing.filter(f => f.category === 'TICKET');
  }

  return (
    <div className="p-10 max-w-7xl mx-auto animate-in fade-in duration-500">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`w-2 h-2 rounded-full ${isAttractionView ? 'bg-blue-500' : 'bg-[#6c33e8]'}`}></span>
            <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${isAttractionView ? 'text-blue-500' : 'text-[#6c33e8]'}`}>Facility Management</span>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">{label}</h1>
          <p className="text-sm text-gray-400 mt-3 font-medium max-w-2xl leading-relaxed">
            {isAttractionView 
              ? '파크 내 어트랙션의 가동 현황과 대기 시간, 사이니지를 통합 관리합니다.' 
              : '현장 매표소와 키오스크, MD 및 식음료 매장의 장비 운영 상태를 관리합니다.'}
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="bg-[#6c33e8] text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-purple-100 flex items-center gap-2 hover:scale-105 transition-all active:scale-95">
            <Plus size={18} />
            {isAttractionView ? (activeTab === 'SIGN' ? '사이니지 등록' : '어트랙션 등록') : (activeTab === 'INFRA_RETAIL' ? '리테일 추가' : '매표 시설 추가')}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-10 gap-10">
        {isAttractionView ? (
          <>
            <TabButton id="ATTR" label="어트랙션" active={activeTab === 'ATTR'} onClick={() => setActiveTab('ATTR')} />
            <TabButton id="SIGN" label="사이니지" active={activeTab === 'SIGN'} onClick={() => setActiveTab('SIGN')} />
            <TabButton id="WAIT" label="웨이팅 관리" active={activeTab === 'WAIT'} onClick={() => setActiveTab('WAIT')} />
          </>
        ) : (
          <>
            <TabButton id="INFRA_TICKET" label="매표 시설" active={activeTab === 'INFRA_TICKET'} onClick={() => setActiveTab('INFRA_TICKET')} />
            <TabButton id="INFRA_RETAIL" label="리테일" active={activeTab === 'INFRA_RETAIL'} onClick={() => setActiveTab('INFRA_RETAIL')} />
          </>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {currentFacilities.map(fac => (
          <div key={fac.id} className={`bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 border-b-8 transition-all group ${
            fac.status === 'normal' ? 'hover:border-b-blue-500' : fac.status === 'warning' ? 'hover:border-b-orange-500' : 'hover:border-b-red-500'
          }`}>
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-3xl shadow-inner">{fac.icon}</div>
              <div className={`px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-tighter ${
                fac.status === 'normal' ? 'bg-green-100 text-green-600' : fac.status === 'warning' ? 'bg-orange-100 text-orange-600' : 'bg-red-100 text-red-600'
              }`}>
                {fac.count}
              </div>
            </div>
            <h3 className="text-[20px] font-black text-gray-900 mb-2">{fac.name}</h3>
            <p className="text-[14px] text-gray-500 leading-relaxed font-medium mb-6">{fac.desc}</p>
            <div className="pt-6 border-t border-gray-50 flex gap-3">
              <button className="flex-1 py-3 rounded-xl text-[12px] font-black bg-gray-900 text-white flex items-center justify-center gap-2 hover:bg-black transition-colors">
                <PlayCircle size={14} /> 관제
              </button>
              <button className="flex-1 py-3 rounded-xl bg-gray-50 text-gray-400 text-[12px] font-black flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
                <History size={14} /> 기록
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Banner */}
      <div className="bg-gray-900 text-white rounded-[40px] p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-purple-200">
        <div className="flex items-center gap-6">
           <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-3xl">🛡️</div>
           <div>
             <h4 className="text-xl font-black">시설 통합 관제 시스템 활성화 중</h4>
             <p className="text-sm text-gray-400 font-medium mt-1">모든 기기의 실시간 상태가 서버와 동기화되고 있습니다.</p>
           </div>
        </div>
        <button className="bg-white text-gray-900 px-10 py-5 rounded-2xl font-black text-sm hover:scale-105 transition-all flex items-center gap-2 shadow-lg">
          <Monitor size={18} /> 실시간 관제 대시보드
        </button>
      </div>
    </div>
  );
};

const TabButton = ({ id, label, active, onClick }: { id: string; label: string; active: boolean; onClick: () => void }) => (
  <button 
    onClick={onClick} 
    className={`pb-4 text-[16px] font-black transition-all relative ${active ? 'text-black' : 'text-gray-400 hover:text-gray-600'}`}
  >
    {label}
    {active && <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#6c33e8] rounded-t-full animate-in fade-in" />}
  </button>
);

export default FacilityManagement;
