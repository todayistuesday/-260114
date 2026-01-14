
import React from 'react';
import { User, ChevronRight, Download, Copy } from 'lucide-react';

interface TopBarProps {
  activeMenu: string;
  view: 'LIST' | 'FORM';
  setView: (view: 'LIST' | 'FORM') => void;
  label: string;
  onDownload: () => void;
  onCopy: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ activeMenu, view, setView, label, onDownload, onCopy }) => {
  const getBreadcrumbs = () => {
    const isFac = activeMenu.startsWith('FAC_');
    const crumbs = [isFac ? '시설 관리' : '상품관리'];
    crumbs.push(`${label} 관리`);
    if (view === 'FORM') crumbs.push('상품 등록');
    return crumbs;
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-4">
        <nav className="flex items-center gap-2 text-[13px] text-gray-400">
          {getBreadcrumbs().map((crumb, idx) => (
            <React.Fragment key={idx}>
              <span 
                className={`cursor-pointer ${idx === getBreadcrumbs().length - 1 ? 'text-[#6c33e8] font-bold' : 'hover:text-gray-600'}`}
                onClick={() => idx < 2 && setView('LIST')}
              >
                {crumb}
              </span>
              {idx < getBreadcrumbs().length - 1 && <ChevronRight size={14} />}
            </React.Fragment>
          ))}
        </nav>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Prototype Tools Section */}
        <div className="flex items-center gap-2 border-r pr-4 border-gray-100">
          <button 
            onClick={onDownload}
            className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl text-[11px] font-black hover:bg-black transition-all"
          >
            <Download size={14} />
            HTML 다운로드
          </button>
          <button 
            onClick={onCopy}
            className="flex items-center gap-2 bg-[#F24E1E] text-white px-4 py-2 rounded-xl text-[11px] font-black hover:opacity-90 transition-all"
          >
            <Copy size={14} />
            Figma 코드 복사
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full border border-green-100">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-green-700 uppercase tracking-tighter">System Live</span>
        </div>
        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500">
          <User size={18} />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
