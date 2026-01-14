
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  CheckSquare, 
  Building2, 
  Wrench, 
  Users, 
  CreditCard, 
  Link, 
  ShieldCheck, 
  BarChart3, 
  Settings,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-react';

interface SidebarProps {
  activeMenu: string;
  onMenuSelect: (id: string) => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeMenu, onMenuSelect, isCollapsed, onToggle }) => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>('PRODUCT');

  const menuItems = [
    { 
      id: 'DASHBOARD', 
      label: '대시보드', 
      icon: <LayoutDashboard size={18} />,
      subItems: [
        { id: 'DASH_VISITORS', label: '방문자수' },
        { id: 'DASH_SALES', label: '매출요약' },
        { id: 'DASH_HEATMAP', label: '혼잡도 히트맵' },
        { id: 'DASH_TRENDS', label: '채널별 판매 추이' },
      ]
    },
    { 
      id: 'PRODUCT', 
      label: '상품', 
      icon: <Package size={18} />,
      subItems: [
        { id: 'PRODUCT_GENERAL', label: '입장권 상품 관리' },
        { id: 'PRODUCT_ANNUAL', label: '연간이용권 상품 관리' },
        { id: 'PRODUCT_PACKAGE', label: '패키지권 상품관리' },
        { id: 'PRODUCT_GROUP', label: '단체상품관리' },
        { id: 'PRODUCT_EXP', label: '체험 상품 관리' },
        { id: 'PRODUCT_MD', label: 'MD 상품 관리' },
      ]
    },
    { 
      id: 'SALES', 
      label: '판매 (내역)', 
      icon: <ShoppingCart size={18} />,
      subItems: [
        { id: 'SALES_LIST', label: '예매 내역' },
        { id: 'SALES_TICKET', label: '발권 내역' },
      ]
    },
    { 
      id: 'INSPECTION', 
      label: '사용(검표) 처리', 
      icon: <CheckSquare size={18} />,
      subItems: [
        { id: 'INSPECT_TICKET', label: '티켓 검표' },
        { id: 'INSPECT_STATUS', label: '검표 현황' },
      ]
    },
    { 
      id: 'FACILITY', 
      label: '시설 관리', 
      icon: <Building2 size={18} />,
      subItems: [
        { id: 'FAC_RETAIL_MGMT', label: '매표 및 리테일 관리' },
        { id: 'FAC_ATTR_MGMT', label: '어트랙션 관리' },
      ]
    },
    { 
      id: 'OPERATION', 
      label: '운영', 
      icon: <Wrench size={18} />,
      subItems: [
        { id: 'OP_EVENT', label: '이벤트 관리' },
        { id: 'OP_NOTICE', label: '공지사항' },
      ]
    },
    { 
      id: 'CUSTOMER', 
      label: '고객/마케팅', 
      icon: <Users size={18} />,
      subItems: [
        { id: 'CUST_INFO', label: '회원 정보 조회' },
        { id: 'CUST_SMS', label: '알림톡/SMS 발송' },
      ]
    },
    { id: 'CASHBAND', label: '캐시밴드 관리', icon: <CreditCard size={18} /> },
    { 
      id: 'ADMIN', 
      label: '관리자', 
      icon: <ShieldCheck size={18} />,
      subItems: [
        { id: 'ADM_BASIC', label: '기본 정보 설정' },
        { id: 'ADM_STAFF', label: '직원 계정 관리' },
      ]
    },
    { 
      id: 'REPORT', 
      label: '보고서', 
      icon: <BarChart3 size={18} />,
      subItems: [
        { id: 'REP_SALES', label: '매출 보고서' },
        { id: 'REP_STATS', label: '통계' },
      ]
    },
    { id: 'SYSTEM', label: '시스템관리', icon: <Settings size={18} /> },
  ];

  return (
    <aside className={`bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0 overflow-hidden transition-all duration-300 shadow-xl ${isCollapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo & Toggle */}
      <div className={`h-16 flex items-center justify-between border-b border-gray-100 flex-shrink-0 transition-all ${isCollapsed ? 'px-0 justify-center' : 'px-6'}`}>
        {!isCollapsed && (
          <div className="flex items-center gap-1 font-bold text-lg animate-in fade-in">
            <span className="text-[#6c33e8]">maketicket</span>
            <span className="text-[#444]">ADM</span>
          </div>
        )}
        <button 
          onClick={onToggle}
          className={`w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 text-[#6c33e8] hover:bg-[#6c33e8] hover:text-white transition-all ${isCollapsed ? '' : ''}`}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 custom-scrollbar">
        {menuItems.map((item) => (
          <div key={item.id} className="mb-2 px-3">
            <button
              onClick={() => {
                if (isCollapsed) {
                  onToggle(); // 접힌 상태에서 클릭 시 먼저 펼침
                  setExpandedCategory(item.id);
                } else if (item.subItems) {
                  setExpandedCategory(expandedCategory === item.id ? null : item.id);
                } else {
                  onMenuSelect(item.id);
                }
              }}
              title={isCollapsed ? item.label : undefined}
              className={`w-full flex items-center justify-between transition-all rounded-xl ${
                isCollapsed ? 'px-0 py-3 justify-center' : 'px-4 py-2.5'
              } ${
                activeMenu.startsWith(item.id) 
                  ? 'bg-[#6c33e8] text-white shadow-lg shadow-purple-100' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-[#6c33e8]'
              }`}
            >
              <div className={`flex items-center ${isCollapsed ? '' : 'gap-3'}`}>
                <span className={`${activeMenu.startsWith(item.id) ? 'text-white' : 'text-[#6c33e8]'}`}>
                  {item.icon}
                </span>
                {!isCollapsed && (
                  <span className="text-[13px] font-bold tracking-tight animate-in fade-in">
                    {item.label}
                  </span>
                )}
              </div>
              {!isCollapsed && item.subItems && (
                <ChevronDown 
                  size={14} 
                  className={`transition-transform duration-200 ${expandedCategory === item.id ? 'rotate-180' : ''}`} 
                />
              )}
            </button>
            
            {item.subItems && expandedCategory === item.id && !isCollapsed && (
              <div className="mt-1 ml-4 border-l-2 border-gray-100 pl-2 space-y-0.5 animate-in slide-in-from-top-2 duration-300">
                {item.subItems.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => onMenuSelect(sub.id)}
                    className={`w-full text-left px-3 py-2 text-[12px] rounded-lg transition-colors ${
                      activeMenu === sub.id 
                        ? 'text-[#6c33e8] font-extrabold bg-[#f5f0ff]' 
                        : 'text-gray-400 hover:text-[#6c33e8] hover:bg-gray-50'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* User Footer */}
      <div className={`p-4 border-t border-gray-100 bg-gray-50/50 flex-shrink-0 transition-all ${isCollapsed ? 'flex justify-center' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-[#6c33e8] flex-shrink-0 shadow-sm">
            <User size={20} />
          </div>
          {!isCollapsed && (
            <div className="flex-1 overflow-hidden animate-in fade-in">
              <p className="text-xs font-black text-gray-800 truncate">최고관리자님</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">Online</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
