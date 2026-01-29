
import React, { useState, useMemo } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import JSZip from 'jszip';
import { ICON_REGISTRY } from './icons/IconRegistry';
import { IconCategory, IconDefinition, IconProps } from './types';

const CATEGORIES: IconCategory[] = [
  'System Core',
  'Execution',
  'Memory',
  'Boot / Firmware',
  'Devices & Buses',
  'UI Tree',
  'Time',
  'Graph / Binding',
  'Observation / Events',
  'Assets & Media'
];

const PALETTE: Record<IconCategory, { stroke: string; fill: string }> = {
  'System Core': { stroke: '#44403c', fill: '#d6d3d144' }, 
  'Execution': { stroke: '#166534', fill: '#bbf7d066' }, 
  'Memory': { stroke: '#92400e', fill: '#fef3c766' }, 
  'Boot / Firmware': { stroke: '#3f6212', fill: '#ecfccb66' }, 
  'Devices & Buses': { stroke: '#065f46', fill: '#ccfbf166' }, 
  'UI Tree': { stroke: '#15803d', fill: '#dcfce766' }, 
  'Time': { stroke: '#a16207', fill: '#fef9c366' }, 
  'Graph / Binding': { stroke: '#374151', fill: '#f3f4f666' }, 
  'Observation / Events': { stroke: '#0f766e', fill: '#ccfbf166' }, 
  'Assets & Media': { stroke: '#7c2d12', fill: '#ffedd566' },
};

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<IconCategory | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [previewSize, setPreviewSize] = useState(48);
  const [selectedIcon, setSelectedIcon] = useState<IconDefinition | null>(null);
  const [botanicalMode, setBotanicalMode] = useState(true);
  const [zenMode, setZenMode] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [workbench, setWorkbench] = useState<IconDefinition[]>([]);

  const filteredIcons = useMemo(() => {
    return ICON_REGISTRY.filter(icon => {
      const matchesCategory = selectedCategory === 'All' || icon.category === selectedCategory;
      const matchesSearch = icon.name.toLowerCase().includes(searchTerm.toLowerCase()) || icon.id.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const addToWorkbench = (icon: IconDefinition) => {
    setWorkbench(prev => [...prev, icon].slice(-12));
  };

  const getIconProps = (category: IconCategory): IconProps => ({
    strokeWidth,
    color: botanicalMode ? PALETTE[category].stroke : '#1a1c1a',
    fillColor: botanicalMode ? PALETTE[category].fill : 'none',
  });

  const exportAllAsZip = async () => {
    setIsExporting(true);
    try {
      const zip = new JSZip();
      ICON_REGISTRY.forEach(icon => {
        const props = getIconProps(icon.category);
        const svgString = renderToStaticMarkup(<icon.Component size={64} {...props} />);
        zip.file(`${icon.id}.svg`, svgString);
      });
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'thingos-icons.zip';
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export failed', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            <span className="text-green-600">🌱</span> ThingOS Icon Studio
          </h1>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Botanical Primitives • v0.4</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-6">
          {/* Preview Size Slider */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Size</span>
            <input 
              type="range" 
              min="16" 
              max="128" 
              step="8"
              value={previewSize}
              onChange={(e) => setPreviewSize(parseInt(e.target.value))}
              className="w-24 accent-green-600"
            />
            <span className="text-[10px] font-black text-gray-600 w-8">{previewSize}px</span>
          </div>

          <div className="relative">
            <input 
              type="text" 
              placeholder="Search atoms..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 w-full md:w-48"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </span>
          </div>
          
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setBotanicalMode(true)}
              className={`px-3 py-1.5 rounded-md text-[10px] font-black transition-all ${botanicalMode ? 'bg-white shadow-sm text-green-700' : 'text-gray-400 hover:text-gray-600'}`}
            >
              BOTANICAL
            </button>
            <button 
              onClick={() => setBotanicalMode(false)}
              className={`px-3 py-1.5 rounded-md text-[10px] font-black transition-all ${!botanicalMode ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
            >
              MONO
            </button>
          </div>

          <button 
            onClick={exportAllAsZip}
            disabled={isExporting}
            className="px-4 py-2 bg-green-600 text-white rounded-lg text-xs font-black uppercase tracking-widest hover:bg-green-700 transition-colors shadow-sm disabled:opacity-50"
          >
            {isExporting ? 'Bundling...' : 'Export ZIP'}
          </button>

          <button 
            onClick={() => setZenMode(!zenMode)}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors ${zenMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            ZEN
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        <aside className="w-52 bg-white border-r border-gray-200 overflow-y-auto hidden lg:block p-4 space-y-1">
          <button 
            onClick={() => setSelectedCategory('All')}
            className={`w-full text-left px-3 py-2 rounded-lg text-[10px] font-black tracking-tight transition-all ${selectedCategory === 'All' ? 'bg-green-50 text-green-800' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            ALL ATOMS
          </button>
          <div className="h-px bg-gray-100 my-4"></div>
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`w-full text-left px-3 py-2 rounded-lg text-[10px] font-black tracking-tighter uppercase ${selectedCategory === cat ? 'bg-green-50 text-green-800' : 'text-gray-400 hover:bg-gray-50'}`}
            >
              {cat}
            </button>
          ))}
        </aside>

        <main className="flex-1 overflow-y-auto p-8 pb-32">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-6">
            {filteredIcons.map(icon => (
              <div key={icon.id} className="group relative">
                <button
                  onClick={() => setSelectedIcon(icon)}
                  onDoubleClick={() => addToWorkbench(icon)}
                  className={`w-full flex flex-col items-center justify-center p-8 bg-white rounded-[2rem] border transition-all duration-300 active:scale-95 ${selectedIcon?.id === icon.id ? 'border-green-500 shadow-md ring-1 ring-green-100' : 'border-gray-100 hover:border-gray-300'}`}
                >
                  <div className="transition-transform group-hover:scale-110">
                    <icon.Component size={previewSize} {...getIconProps(icon.category)} />
                  </div>
                  {!zenMode && (
                    <div className="mt-5 flex flex-col items-center overflow-hidden w-full">
                      <span className="text-[9px] font-black text-gray-400 mono tracking-tight text-center truncate w-full uppercase">
                        {icon.name.split('.').pop()}
                      </span>
                      <span className="text-[7px] text-gray-300 mono uppercase truncate w-full text-center">{icon.id}</span>
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>
        </main>

        {selectedIcon && (
          <aside className="w-80 bg-white border-l border-gray-200 overflow-y-auto p-6 space-y-8 animate-in slide-in-from-right duration-500 shadow-2xl z-20">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="px-1.5 py-0.5 bg-gray-100 text-[9px] font-black text-gray-500 rounded uppercase tracking-tighter">
                  {selectedIcon.category}
                </span>
                <h2 className="text-xl font-black text-gray-900 mono tracking-tighter leading-none">{selectedIcon.name}</h2>
              </div>
              <button onClick={() => setSelectedIcon(null)} className="text-gray-300 hover:text-gray-900 transition-colors">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="aspect-square flex items-center justify-center bg-[#fdfdfd] border border-gray-100 rounded-[3rem] p-12 text-gray-900 shadow-inner">
              <selectedIcon.Component size={144} {...getIconProps(selectedIcon.category)} />
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] border-b border-gray-50 pb-1">Botanical Geometry</h3>
                <p className="text-xs text-gray-600 leading-relaxed italic font-medium">"{selectedIcon.visual}"</p>
              </div>

              {selectedIcon.notes.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] border-b border-gray-50 pb-1">System Ontology</h3>
                  <ul className="space-y-2">
                    {selectedIcon.notes.map((note, idx) => (
                      <li key={idx} className="flex gap-3 text-[11px] text-gray-500 font-medium">
                        <span className="text-green-600 flex-shrink-0">🌱</span>
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button 
              className="w-full bg-gray-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl active:scale-95"
              onClick={() => {
                const props = getIconProps(selectedIcon.category);
                const svgString = renderToStaticMarkup(<selectedIcon.Component size={512} {...props} />);
                navigator.clipboard.writeText(svgString);
                alert('SVG Harvested!');
              }}
            >
              Harvest SVG String
            </button>
          </aside>
        )}
      </div>

      <div className={`fixed bottom-0 left-0 right-0 z-40 transition-transform duration-500 ${workbench.length > 0 ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="bg-[#f0ede6]/90 backdrop-blur-lg border-t border-[#d8d4c7] px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 flex-1 scrollbar-hide">
            {workbench.map((icon, idx) => (
              <div key={`${icon.id}-${idx}`} className="flex-shrink-0 flex items-center animate-in zoom-in duration-300">
                <div className="p-3 bg-white rounded-2xl border border-[#d8d4c7] text-gray-900 group relative shadow-sm">
                  <icon.Component size={32} {...getIconProps(icon.category)} />
                  <span className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] cursor-pointer" onClick={() => setWorkbench(prev => prev.filter((_, i) => i !== idx))}>×</span>
                </div>
                {idx < workbench.length - 1 && <div className="w-6 h-px bg-[#d8d4c7] mx-1 opacity-50"></div>}
              </div>
            ))}
          </div>
          <div className="flex flex-col items-end gap-2 ml-10 pl-10 border-l border-[#d8d4c7]">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">Workbench / Nasin</span>
            <button onClick={() => setWorkbench([])} className="text-[10px] font-black text-red-700 uppercase tracking-tighter hover:underline">Discard All</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
