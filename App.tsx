
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import ProductForm, { generateInteractiveHTML } from './components/ProductForm';
import ProductList from './components/ProductList';
import FacilityManagement from './components/FacilityManagement';
import { ProductType } from './types';

const App: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string>('PRODUCT_GENERAL');
  const [view, setView] = useState<'LIST' | 'FORM'>('LIST');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  const currentFormDataRef = useRef({
    productName: '',
    dateType: 'PERIOD' as 'DATE' | 'PERIOD',
    maxQuantityType: 'UNLIMITED' as 'UNLIMITED' | 'LIMITED'
  });
  
  useEffect(() => {
    setView('LIST');
  }, [activeMenu]);

  const isFacilityView = activeMenu.startsWith('FAC_');

  const getProductTypeFromMenu = (menu: string): ProductType => {
    if (menu === 'PRODUCT_PACKAGE') return ProductType.PACKAGE;
    return ProductType.GENERAL;
  };

  const getTypeNameLabel = (menu: string) => {
    switch(menu) {
      case 'PRODUCT_GENERAL': return '입장권 상품';
      case 'PRODUCT_ANNUAL': return '연간이용권 상품';
      case 'PRODUCT_PACKAGE': return '패키지권 상품';
      case 'PRODUCT_GROUP': return '단체 상품';
      case 'PRODUCT_EXP': return '체험 상품';
      case 'PRODUCT_MD': return 'MD 상품';
      case 'FAC_RETAIL_MGMT': return '매표 및 리테일 관리';
      case 'FAC_ATTR_MGMT': return '어트랙션 관리';
      default: return '일반 상품';
    }
  };

  const currentType = getProductTypeFromMenu(activeMenu);
  const currentTypeLabel = getTypeNameLabel(activeMenu);

  const handleDownload = () => {
    const data = currentFormDataRef.current;
    const fullHtml = generateInteractiveHTML(
      data.productName || (view === 'LIST' ? `${currentTypeLabel} 목록` : '신규 상품'), 
      currentTypeLabel, 
      { ...data, type: currentType },
      view === 'FORM' ? 'FORM' : (isFacilityView ? 'FACILITY_LIST' : 'LIST')
    );
    
    const blob = new Blob(["\ufeff" + fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `[MarketTicket]_${currentTypeLabel}_프리뷰.html`;
    a.click();
    URL.revokeObjectURL(url);
    
    setToastMessage('전체 기능 포함 HTML 다운로드 완료!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const copyForFigma = () => {
    const data = currentFormDataRef.current;
    const fullHtml = generateInteractiveHTML(
      data.productName || (view === 'LIST' ? `${currentTypeLabel} 목록` : '신규 상품'), 
      currentTypeLabel, 
      { ...data, type: currentType },
      view === 'FORM' ? 'FORM' : (isFacilityView ? 'FACILITY_LIST' : 'LIST')
    );
    
    navigator.clipboard.writeText(fullHtml).then(() => {
      setToastMessage('코드가 클립보드에 복사되었습니다!');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    });
  };

  return (
    <div className="flex min-h-screen relative bg-[#f1f1f4]">
      <Sidebar 
        activeMenu={activeMenu} 
        onMenuSelect={setActiveMenu} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        <TopBar 
          activeMenu={activeMenu} 
          view={view} 
          setView={setView} 
          label={currentTypeLabel}
          onDownload={handleDownload}
          onCopy={copyForFigma}
        />
        
        <main className="flex-1 overflow-auto">
          {/* 본문 상단 여백 강화: py-16 px-8 적용 */}
          <div className="max-w-7xl mx-auto py-16 px-8">
            {isFacilityView ? (
              <FacilityManagement activeMenu={activeMenu} label={currentTypeLabel} />
            ) : view === 'LIST' ? (
              <ProductList 
                type={currentType} 
                label={currentTypeLabel}
                onRegister={() => setView('FORM')} 
              />
            ) : (
              <ProductForm 
                initialType={currentType} 
                label={currentTypeLabel}
                onCancel={() => setView('LIST')}
                onSave={(data) => { currentFormDataRef.current = data; }}
              />
            )}
          </div>
        </main>
      </div>

      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] bg-gray-900 text-white px-8 py-4 rounded-2xl shadow-2xl font-bold animate-in fade-in slide-in-from-top-4">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default App;
