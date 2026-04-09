import React, { useState } from 'react';
import { Network, Sparkles, BrainCircuit, Plus, ExternalLink, Activity, ArrowRight, Zap, ChevronRight, ChevronLeft, Search, User, Mail, Lock, LogOut, Bell, CreditCard, TrendingUp, ThumbsUp, ThumbsDown, X } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false); // Estado para el Cold Start
  const [activeTab, setActiveTab] = useState('grafo');
  const [signalsTab, setSignalsTab] = useState('activas'); // Estado para el Segmented Control
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedSignal, setSelectedSignal] = useState(null); // Estado para la Vista de Detalle

  // Mock Data: Grafo
  const graphNodes = [
    { id: 1, label: 'Vision Pro UI', x: 50, y: 35, heat: 'high', type: 'core' },
    { id: 2, label: 'Spatial Computing', x: 20, y: 50, heat: 'medium', type: 'node' },
    { id: 3, label: 'SwiftUI', x: 80, y: 45, heat: 'low', type: 'node' },
    { id: 4, label: 'AI Avatars', x: 35, y: 70, heat: 'high', type: 'node' },
    { id: 5, label: 'Unreal Engine 5', x: 70, y: 75, heat: 'medium', type: 'node' },
  ];

  const graphEdges = [
    { source: 1, target: 2 },
    { source: 1, target: 3 },
    { source: 2, target: 4 },
    { source: 4, target: 5 },
  ];

  // Mock Data: Alertas
  const alerts = [
    { id: 1, title: 'Tutoriales de interfaces espaciales explotando en TikTok', score: 98, source: 'TikTok', time: 'hace 2h', aiSummary: 'Los vídeos bajo el hashtag #VisionOS están teniendo un ratio de finalización inusual. La audiencia pide tutoriales en Swift. Ángulo recomendado: "Crea tu primera app espacial en 5 min".' },
    { id: 2, title: 'Debate en Reddit sobre el uso de Cursor AI vs Copilot', score: 92, source: 'Reddit', time: 'hace 5h', aiSummary: 'Post viral en r/programming debatiendo si Cursor reemplazará a VSCode. Muchas dudas sin resolver. Ángulo recomendado: Comparativa honesta de ambas herramientas en un proyecto real.' },
    { id: 3, title: 'Nuevos assets de UE5 gratis creando tendencia', score: 85, source: 'X', time: 'hace 8h', aiSummary: 'Epic Games acaba de liberar assets que la comunidad está usando para hacer cinemáticas fotorrealistas. Alto potencial para un video recopilatorio de recursos.' },
  ];

  // Mock Data: Predicciones
  const predictions = [
    { id: 1, title: 'Integración de IA en motores de físicas para videojuegos', probability: 78, reason: 'Fuerte conexión emergente entre "Unreal Engine 5" y "AI Avatars" en tu Synapse.' },
    { id: 2, title: 'Nuevos frameworks declarativos para VisionOS', probability: 65, reason: 'Basado en el crecimiento estable de "Vision Pro UI" y maduración de "SwiftUI".' },
  ];

  // Mock Data: Referentes
  const references = [
    { id: 1, name: 'Marques Brownlee', url: 'youtube.com/mkbhd', status: 'Sincronizado' },
    { id: 2, name: 'Fireship', url: 'youtube.com/fireship', status: 'Sincronizado' },
    { id: 3, name: 'r/UI_Design', url: 'reddit.com/r/UI_Design', status: 'Sincronizando...' },
  ];

  return (
    <div className="flex justify-center bg-[#E5E5EA] min-h-screen p-4 font-sans text-black">
      {/* Contenedor del Dispositivo (iPhone frame) */}
      <div className="w-full max-w-[393px] h-[852px] bg-[#F2F2F7] rounded-[50px] shadow-2xl overflow-hidden flex flex-col relative border-[10px] border-black">
        
        {/* iOS Dynamic Island / Status Bar Area */}
        <div className="absolute top-0 w-full h-14 z-50 flex justify-between items-end px-7 pb-2 pointer-events-none">
          <span className="text-[15px] font-semibold tracking-tight">9:41</span>
          <div className="flex gap-1.5 items-center pb-0.5">
            <Activity size={16} strokeWidth={2} />
            <div className="w-6 h-3 bg-black rounded-sm relative">
                <div className="absolute right-[-3px] top-[3px] w-[2px] h-[6px] bg-black rounded-r-sm"></div>
            </div>
          </div>
        </div>

        {!isAuthenticated ? (
          <div className="flex-1 flex flex-col justify-center px-6 bg-[#F2F2F7] z-10 relative">
            <div className="mb-10 text-center">
              <div className="w-[88px] h-[88px] bg-gradient-to-t from-[#FF3B30] to-[#FF9500] rounded-[22px] flex items-center justify-center mx-auto mb-6 shadow-[0_10px_25px_rgba(255,59,48,0.35)]">
                {/* Icono SVG Personalizado: Bengala Vertical Emitiendo */}
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="transform -translate-y-0.5">
                  <rect x="10" y="14" width="4" height="8" rx="1.5" fill="white" stroke="none" />
                  <path d="M12 12V3" strokeWidth="2" />
                  <path d="M16 13l4-5" strokeWidth="2" />
                  <path d="M8 13L4 8" strokeWidth="2" />
                  <path d="M14 10l4.5-1.5" />
                  <path d="M10 10L5.5 8.5" />
                  <circle cx="12" cy="2" r="1.5" fill="white" stroke="none" />
                  <circle cx="21" cy="7" r="1.5" fill="white" stroke="none" />
                  <circle cx="3" cy="7" r="1.5" fill="white" stroke="none" />
                </svg>
              </div>
              <h1 className="text-[32px] font-bold tracking-tight mb-2">Flare</h1>
              <p className="text-[17px] text-[#3C3C43]/60">Inicia sesión para descubrir tendencias.</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-[10px] overflow-hidden">
                <div className="flex items-center px-4 h-[50px] border-b border-[#3C3C43]/20">
                  <Mail size={20} className="text-[#3C3C43]/40 mr-3" />
                  <input type="email" placeholder="Correo electrónico" className="w-full h-full bg-transparent outline-none text-[17px]" />
                </div>
                <div className="flex items-center px-4 h-[50px]">
                  <Lock size={20} className="text-[#3C3C43]/40 mr-3" />
                  <input type="password" placeholder="Contraseña" className="w-full h-full bg-transparent outline-none text-[17px]" />
                </div>
              </div>

              <button 
                onClick={() => setIsAuthenticated(true)}
                className="w-full h-[50px] bg-[#007AFF] text-white rounded-[14px] font-semibold text-[17px] mt-2 active:bg-[#005bb5] transition-colors"
              >
                Iniciar Sesión
              </button>
            </div>
          </div>
        ) : !hasOnboarded ? (
          /* VISTA: ONBOARDING (Cold Start) */
          <div className="flex-1 flex flex-col px-6 bg-[#F2F2F7] z-20 relative justify-center pt-10">
            <div className="w-[80px] h-[80px] bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-black/5">
              <BrainCircuit size={40} className="text-[#007AFF]" strokeWidth={1.5} />
            </div>
            <h2 className="text-[28px] font-bold text-center leading-tight mb-3">Calibra tu Brain</h2>
            <p className="text-[17px] text-[#3C3C43]/60 text-center mb-8 leading-normal">
              Pega el link de tu canal, un referente que admires o un blog. La IA aprenderá tu nicho para encontrar ideas ganadoras.
            </p>
            
            <div className="bg-white rounded-[10px] flex items-center px-3 h-[50px] shadow-sm mb-6">
              <ExternalLink size={20} className="text-[#3C3C43]/40 mr-2" />
              <input type="text" placeholder="https://youtube.com/..." className="w-full h-full bg-transparent outline-none text-[17px]" />
            </div>
            
            <button 
              onClick={() => setHasOnboarded(true)}
              className="w-full h-[50px] bg-[#007AFF] text-white rounded-[14px] font-semibold text-[17px] active:bg-[#005bb5] transition-colors"
            >
              Comenzar Radar
            </button>
            <button 
              onClick={() => setHasOnboarded(true)}
              className="w-full h-[50px] text-[#007AFF] bg-transparent font-medium text-[17px] mt-2"
            >
              Omitir por ahora
            </button>
          </div>
        ) : (
          <>
            {/* iOS Navigation Bar (Large Title) */}
            <div className="pt-16 px-4 pb-3 bg-[#F2F2F7]/80 backdrop-blur-xl z-20 border-b border-[#3C3C43]/20 sticky top-0">
              <h1 className="text-[34px] font-bold tracking-tight text-black mt-2">
                {activeTab === 'grafo' && 'Your Synapse'}
                {activeTab === 'alertas' && 'Signals'}
                {activeTab === 'cerebro' && 'Brain'}
                {activeTab === 'perfil' && 'Profile'}
              </h1>
            </div>

            {/* CONTENIDO PRINCIPAL */}
            <div className="flex-1 overflow-y-auto relative scrollbar-hide bg-[#F2F2F7]">
              
              {/* VISTA: GRAFO (Radar) */}
              {activeTab === 'grafo' && (
                <div className="w-full h-full relative overflow-hidden">
                  {/* iOS Grid Pattern Background */}
                  <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  
                  {/* Edges */}
                  <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
                    {graphEdges.map((edge, idx) => {
                      const sourceNode = graphNodes.find(n => n.id === edge.source);
                      const targetNode = graphNodes.find(n => n.id === edge.target);
                      return (
                        <line 
                          key={idx}
                          x1={`${sourceNode.x}%`} y1={`${sourceNode.y}%`}
                          x2={`${targetNode.x}%`} y2={`${targetNode.y}%`}
                          stroke="#C6C6C8" strokeWidth="2"
                        />
                      );
                    })}
                  </svg>

                  {/* Nodos */}
                  {graphNodes.map((node) => (
                    <div 
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer flex flex-col items-center gap-1.5 transition-transform active:scale-90"
                      style={{ left: `${node.x}%`, top: `${node.y}%`, zIndex: 10 }}
                    >
                      <div className={`
                        flex items-center justify-center rounded-full shadow-sm border border-black/5 bg-white
                        ${node.type === 'core' ? 'w-[60px] h-[60px]' : 'w-[44px] h-[44px]'}
                      `}>
                        {node.heat === 'high' ? (
                          <Zap size={node.type==='core'?28:20} strokeWidth={1.5} className="text-[#FF9500]" />
                        ) : (
                          <Activity size={node.type==='core'?28:20} strokeWidth={1.5} className="text-[#007AFF]" />
                        )}
                      </div>
                      <span className="text-[12px] font-medium text-black bg-white/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-black/5 shadow-sm text-center max-w-[90px] truncate">
                        {node.label}
                      </span>
                    </div>
                  ))}

              {/* iOS Bottom Sheet (Modal) */}
              <div className={`absolute bottom-0 w-full bg-white rounded-t-[10px] shadow-[0_-5px_20px_rgba(0,0,0,0.1)] transition-transform duration-300 z-50 ${selectedNode ? 'translate-y-0' : 'translate-y-full'}`}>
                {/* Drag Indicator */}
                <div className="w-full flex justify-center pt-2 pb-1">
                  <div className="w-9 h-[5px] bg-[#3C3C43]/30 rounded-full"></div>
                </div>
                
                {selectedNode && (
                  <div className="p-5 pb-8">
                    <div className="flex justify-between items-start mb-2">
                      <h2 className="text-[22px] font-bold leading-tight">{selectedNode.label}</h2>
                      <div className="bg-[#FF9500]/10 text-[#FF9500] px-2 py-1 rounded-md text-[13px] font-semibold">
                        Score: 94
                      </div>
                    </div>
                    <p className="text-[15px] text-[#3C3C43]/60 mb-6 leading-normal">
                      Este tema está ganando tracción rápida en tu ecosistema. Muy pocos videos creados en las últimas 48hrs.
                    </p>
                    <button 
                      onClick={() => setSelectedNode(null)}
                      className="w-full py-[14px] bg-[#007AFF] text-white font-semibold text-[17px] rounded-[14px] active:bg-[#005bb5]"
                    >
                      Analizar Fuentes
                    </button>
                  </div>
                )}
              </div>
              
              {/* Overlay for Bottom Sheet */}
              {selectedNode && (
                 <div className="absolute inset-0 bg-black/20 z-40 transition-opacity" onClick={() => setSelectedNode(null)}></div>
              )}
            </div>
          )}

          {/* VISTA: ALERTAS (iOS Inset Grouped List) */}
          {activeTab === 'alertas' && (
            <div className="flex flex-col h-full">
              {/* iOS Segmented Control */}
              <div className="px-4 pb-3 pt-1">
                <div className="bg-[#767680]/12 p-[2px] rounded-[9px] flex text-[13px] font-semibold">
                  <button 
                    onClick={() => setSignalsTab('activas')}
                    className={`flex-1 py-1.5 rounded-[7px] transition-all ${signalsTab === 'activas' ? 'bg-white shadow-[0_3px_8px_rgba(0,0,0,0.12)] text-black' : 'text-[#3C3C43]/60'}`}
                  >
                    En Tiempo Real
                  </button>
                  <button 
                    onClick={() => setSignalsTab('predicciones')}
                    className={`flex-1 py-1.5 rounded-[7px] transition-all ${signalsTab === 'predicciones' ? 'bg-white shadow-[0_3px_8px_rgba(0,0,0,0.12)] text-black' : 'text-[#3C3C43]/60'}`}
                  >
                    Predicciones
                  </button>
                </div>
              </div>

              {signalsTab === 'activas' ? (
                <div className="p-4 pt-2">
                  <div className="bg-white rounded-[10px] overflow-hidden">
                    {alerts.map((alert, index) => (
                      <div key={alert.id} onClick={() => setSelectedSignal(alert)} className="relative active:bg-[#D1D1D6] transition-colors cursor-pointer">
                        <div className="p-4 flex flex-col gap-1">
                          <div className="flex justify-between items-center text-[13px] mb-1">
                            <span className="text-[#3C3C43]/60 font-medium">{alert.source} • {alert.time}</span>
                            <span className="flex items-center gap-1 font-semibold text-[#34C759]">
                              <Sparkles size={12} strokeWidth={2} /> {alert.score}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <h3 className="text-[17px] leading-snug font-normal text-black">{alert.title}</h3>
                            <ChevronRight size={20} className="text-[#3C3C43]/30 flex-shrink-0" strokeWidth={2} />
                          </div>
                        </div>
                        {/* iOS List Separator */}
                        {index < alerts.length - 1 && (
                          <div className="h-[0.5px] bg-[#3C3C43]/20 ml-4 absolute bottom-0 left-0 right-0"></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 pt-2 space-y-4">
                  <div className="px-2 pb-2">
                    <p className="text-[13px] text-[#3C3C43]/60 text-center leading-normal">
                      Temas que aún no son tendencia global, pero tienen alta probabilidad de serlo según las conexiones actuales en tu Synapse.
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-[10px] overflow-hidden">
                    {predictions.map((prediction, index) => (
                      <div key={prediction.id} onClick={() => setSelectedSignal({...prediction, source: 'Synapse Engine', aiSummary: prediction.reason})} className="relative active:bg-[#D1D1D6] transition-colors cursor-pointer">
                        <div className="p-4 flex flex-col gap-2">
                          <div className="flex justify-between items-center mb-1">
                            <span className="flex items-center gap-1.5 text-[12px] font-bold text-[#007AFF] bg-[#007AFF]/10 px-2 py-0.5 rounded-md uppercase tracking-wide">
                              <TrendingUp size={12} strokeWidth={2.5} /> {prediction.probability}% Probabilidad
                            </span>
                          </div>
                          <h3 className="text-[17px] leading-snug font-semibold text-black">{prediction.title}</h3>
                          <div className="flex items-start gap-2 mt-1 bg-[#F2F2F7] p-2.5 rounded-[8px]">
                            <Network size={14} className="text-[#3C3C43]/50 mt-0.5 flex-shrink-0" />
                            <p className="text-[13px] text-[#3C3C43]/80 leading-snug">
                              {prediction.reason}
                            </p>
                          </div>
                        </div>
                        {/* iOS List Separator */}
                        {index < predictions.length - 1 && (
                          <div className="h-[0.5px] bg-[#3C3C43]/20 ml-4 absolute bottom-0 left-0 right-0"></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VISTA: CEREBRO (Entrenamiento) */}
          {activeTab === 'cerebro' && (
            <div className="p-4 pt-2 space-y-6">
              
              {/* iOS Style Search/Input Bar */}
              <div className="flex gap-3 items-center">
                <div className="flex-1 bg-[#767680]/10 rounded-[10px] flex items-center px-2 h-[36px]">
                  <Search size={16} className="text-[#3C3C43]/60 ml-1 mr-1.5" strokeWidth={2} />
                  <input 
                    type="text" 
                    placeholder="Añadir URL de referencia..." 
                    className="bg-transparent w-full text-[17px] outline-none placeholder-[#3C3C43]/60 text-black h-full"
                  />
                </div>
                <button className="text-[#007AFF] font-semibold text-[17px]">
                  Añadir
                </button>
              </div>

              {/* iOS Inset Grouped List for References */}
              <div>
                <h3 className="text-[13px] text-[#3C3C43]/60 uppercase tracking-wide ml-4 mb-2">Fuentes Sincronizadas</h3>
                <div className="bg-white rounded-[10px] overflow-hidden">
                  {references.map((ref, index) => (
                    <div key={ref.id} className="relative flex items-center p-3 pl-4">
                      <div className="w-[30px] h-[30px] rounded-[8px] bg-[#007AFF] flex items-center justify-center mr-3 flex-shrink-0">
                        <BrainCircuit size={16} className="text-white" strokeWidth={1.5} />
                      </div>
                      <div className="flex-1 min-w-0 pr-4">
                        <p className="text-[17px] font-normal truncate">{ref.name}</p>
                        <p className="text-[13px] text-[#3C3C43]/60 truncate">{ref.url}</p>
                      </div>
                      <div className="flex-shrink-0 flex items-center gap-2">
                        <span className="text-[15px] text-[#3C3C43]/60">
                          {ref.status === 'Sincronizado' ? 'Listo' : 'Procesando'}
                        </span>
                        <ChevronRight size={20} className="text-[#3C3C43]/30" strokeWidth={2} />
                      </div>

                      {/* iOS List Separator */}
                      {index < references.length - 1 && (
                        <div className="h-[0.5px] bg-[#3C3C43]/20 ml-[58px] absolute bottom-0 left-0 right-0"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              <p className="text-[13px] text-[#3C3C43]/60 text-center px-4 leading-normal">
                La IA analizará el contenido de estos canales para entender tu nicho y tono ideal.
              </p>
            </div>
          )}

          {/* VISTA: PERFIL */}
          {activeTab === 'perfil' && (
            <div className="p-4 pt-6 space-y-8">
              {/* Perfil Info */}
              <div className="flex flex-col items-center">
                <div className="w-[88px] h-[88px] bg-gradient-to-br from-[#007AFF] to-[#5856D6] rounded-full flex items-center justify-center mb-4 shadow-md">
                  <User size={40} className="text-white" strokeWidth={1.5} />
                </div>
                <h2 className="text-[22px] font-bold">Creador Tech</h2>
                <p className="text-[15px] text-[#3C3C43]/60">creador@example.com</p>
              </div>

              {/* Settings List (iOS Inset Grouped) */}
              <div>
                <div className="bg-white rounded-[10px] overflow-hidden">
                  <div className="relative flex items-center p-3 pl-4 active:bg-[#D1D1D6] transition-colors cursor-pointer">
                    <div className="w-[30px] h-[30px] rounded-[8px] bg-[#34C759] flex items-center justify-center mr-3 flex-shrink-0">
                      <CreditCard size={16} className="text-white" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[17px] font-normal">Suscripción</p>
                    </div>
                    <div className="flex items-center gap-2 pr-2">
                      <span className="text-[15px] text-[#3C3C43]/60">Pro</span>
                      <ChevronRight size={20} className="text-[#3C3C43]/30" strokeWidth={2} />
                    </div>
                    <div className="h-[0.5px] bg-[#3C3C43]/20 ml-[58px] absolute bottom-0 left-0 right-0"></div>
                  </div>

                  <div className="relative flex items-center p-3 pl-4 active:bg-[#D1D1D6] transition-colors cursor-pointer">
                    <div className="w-[30px] h-[30px] rounded-[8px] bg-[#FF9500] flex items-center justify-center mr-3 flex-shrink-0">
                      <Bell size={16} className="text-white" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[17px] font-normal">Notificaciones Push</p>
                    </div>
                    <div className="pr-2">
                      <ChevronRight size={20} className="text-[#3C3C43]/30" strokeWidth={2} />
                    </div>
                    <div className="h-[0.5px] bg-[#3C3C43]/20 ml-[58px] absolute bottom-0 left-0 right-0"></div>
                  </div>

                  <div 
                    className="relative flex items-center p-3 pl-4 active:bg-[#D1D1D6] transition-colors cursor-pointer"
                    onClick={() => {
                      setIsAuthenticated(false);
                      setActiveTab('grafo');
                    }}
                  >
                    <div className="w-[30px] h-[30px] rounded-[8px] bg-[#FF3B30] flex items-center justify-center mr-3 flex-shrink-0">
                      <LogOut size={16} className="text-white" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[17px] font-normal text-[#FF3B30]">Cerrar Sesión</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* iOS BOTTOM TAB BAR */}
        <div className="h-[83px] bg-[#F2F2F7]/90 backdrop-blur-xl border-t border-[#3C3C43]/20 flex justify-around items-start pt-2 px-2 pb-6 z-20">
          <button 
            onClick={() => { setActiveTab('grafo'); setSelectedNode(null); }}
            className={`flex flex-col items-center gap-1 w-16 transition-colors ${activeTab === 'grafo' ? 'text-[#007AFF]' : 'text-[#999999]'}`}
          >
            <Network size={24} strokeWidth={activeTab === 'grafo' ? 2 : 1.5} />
            <span className="text-[10px] font-medium">Synapse</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('alertas')}
            className={`flex flex-col items-center gap-1 w-16 transition-colors ${activeTab === 'alertas' ? 'text-[#007AFF]' : 'text-[#999999]'}`}
          >
            <Sparkles size={24} strokeWidth={activeTab === 'alertas' ? 2 : 1.5} />
            <span className="text-[10px] font-medium">Signals</span>
          </button>

          <button 
            onClick={() => setActiveTab('cerebro')}
            className={`flex flex-col items-center gap-1 w-16 transition-colors ${activeTab === 'cerebro' ? 'text-[#007AFF]' : 'text-[#999999]'}`}
          >
            <BrainCircuit size={24} strokeWidth={activeTab === 'cerebro' ? 2 : 1.5} />
            <span className="text-[10px] font-medium">Brain</span>
          </button>

          <button 
            onClick={() => setActiveTab('perfil')}
            className={`flex flex-col items-center gap-1 w-16 transition-colors ${activeTab === 'perfil' ? 'text-[#007AFF]' : 'text-[#999999]'}`}
          >
            <User size={24} strokeWidth={activeTab === 'perfil' ? 2 : 1.5} />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      </>
      )}

      {/* VISTA DE DETALLE (Actionability & Feedback Loop) */}
      {selectedSignal && (
        <div className="absolute inset-0 bg-[#F2F2F7] z-50 flex flex-col transition-transform transform translate-y-0">
          {/* Status bar overlap background */}
          <div className="h-14 bg-[#F2F2F7]/90 backdrop-blur-md w-full absolute top-0 z-10"></div>
          
          {/* Header */}
          <div className="pt-14 px-2 pb-2 bg-[#F2F2F7]/90 backdrop-blur-md flex items-center justify-between z-20 border-b border-[#3C3C43]/20">
            <button onClick={() => setSelectedSignal(null)} className="flex items-center text-[#007AFF] px-2 py-1">
              <ChevronLeft size={24} strokeWidth={2} />
              <span className="text-[17px] font-medium ml-[-4px]">Señales</span>
            </button>
            <button onClick={() => setSelectedSignal(null)} className="p-2 text-[#3C3C43]/60 bg-[#767680]/10 rounded-full mr-2">
              <X size={20} strokeWidth={2} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-5 pb-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-[#34C759]/10 text-[#34C759] px-2.5 py-1 rounded-md text-[13px] font-bold uppercase tracking-wider">
                {selectedSignal.score ? `${selectedSignal.score}% Match` : 'Predicción'}
              </span>
              <span className="text-[13px] text-[#3C3C43]/60 font-medium">{selectedSignal.source} • {selectedSignal.time || 'Reciente'}</span>
            </div>
            
            <h2 className="text-[24px] font-bold leading-tight mb-6 text-black">{selectedSignal.title}</h2>
            
            {/* AI Summary Card */}
            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-black/5 mb-6">
              <h3 className="text-[15px] font-semibold mb-3 flex items-center gap-2 text-black">
                <Sparkles size={18} className="text-[#007AFF]" />
                Ángulo recomendado por IA
              </h3>
              <p className="text-[15px] leading-relaxed text-[#3C3C43]/80">
                {selectedSignal.aiSummary}
              </p>
            </div>

            {/* Link to Source */}
            <button className="w-full bg-black text-white rounded-[14px] py-[14px] font-semibold text-[17px] flex justify-center items-center gap-2 mb-10 active:scale-[0.98] transition-transform">
              <ExternalLink size={18} /> Ir a la fuente
            </button>

            {/* Feedback Loop (Entrenamiento) */}
            <div className="pt-6 border-t border-[#3C3C43]/20">
              <p className="text-[13px] text-[#3C3C43]/60 text-center mb-4 uppercase tracking-wider font-semibold">
                Enséñale a tu Cerebro
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedSignal(null)}
                  className="flex-1 bg-white border border-black/5 shadow-sm py-4 rounded-[14px] flex flex-col items-center gap-2 active:bg-[#D1D1D6] transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#34C759]/10 flex items-center justify-center">
                    <ThumbsUp size={20} className="text-[#34C759]" strokeWidth={2} />
                  </div>
                  <span className="text-[15px] font-medium text-black">Me sirve</span>
                </button>
                <button 
                  onClick={() => setSelectedSignal(null)}
                  className="flex-1 bg-white border border-black/5 shadow-sm py-4 rounded-[14px] flex flex-col items-center gap-2 active:bg-[#D1D1D6] transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FF3B30]/10 flex items-center justify-center">
                    <ThumbsDown size={20} className="text-[#FF3B30]" strokeWidth={2} />
                  </div>
                  <span className="text-[15px] font-medium text-black">Descartar</span>
                </button>
              </div>
              <p className="text-[12px] text-[#3C3C43]/40 text-center mt-4">
                Tus respuestas ajustan los nodos en tu Synapse.
              </p>
            </div>
          </div>
        </div>
      )}
        
      {/* iOS Home Indicator */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full z-50 pointer-events-none"></div>

      </div>
    </div>
  );
}