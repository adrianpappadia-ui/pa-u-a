import React, { useState, useEffect, useRef } from 'react';
import { 
  Trophy, 
  Sparkles, 
  Package, 
  BookOpen, 
  RefreshCw, 
  CheckCircle, 
  Volume2, 
  VolumeX,
  Plus,
  Compass,
  Zap,
  Star,
  Flame,
  Layers,
  Award
} from 'lucide-react';

// --- CONFIGURACIÓN DE LOS JUGADORES (ESTAMPITAS) ---
const STICKERS_DATA = [
  // ARGENTINA
  { id: 'arg-1', name: 'Lionel Messi', country: 'Argentina', code: 'ARG', position: 'Delantero', rating: 98, rarity: 'Legendaria', color: 'from-sky-400 to-blue-500', isShiny: true },
  { id: 'arg-2', name: 'Emiliano Martínez', country: 'Argentina', code: 'ARG', position: 'Portero', rating: 88, rarity: 'Especial', color: 'from-sky-400 to-blue-500', isShiny: false },
  { id: 'arg-3', name: 'Enzo Fernández', country: 'Argentina', code: 'ARG', position: 'Centrocampista', rating: 85, rarity: 'Común', color: 'from-sky-300 to-blue-400', isShiny: false },
  { id: 'arg-4', name: 'Ángel Di María', country: 'Argentina', code: 'ARG', position: 'Delantero', rating: 89, rarity: 'Especial', color: 'from-sky-400 to-blue-500', isShiny: false },
  
  // BRASIL
  { id: 'bra-1', name: 'Neymar Jr', country: 'Brasil', code: 'BRA', position: 'Delantero', rating: 94, rarity: 'Legendaria', color: 'from-yellow-400 to-green-600', isShiny: true },
  { id: 'bra-2', name: 'Vinícius Jr', country: 'Brasil', code: 'BRA', position: 'Delantero', rating: 91, rarity: 'Especial', color: 'from-yellow-400 to-green-600', isShiny: true },
  { id: 'bra-3', name: 'Alisson Becker', country: 'Brasil', code: 'BRA', position: 'Portero', rating: 89, rarity: 'Especial', color: 'from-yellow-300 to-green-500', isShiny: false },
  { id: 'bra-4', name: 'Rodrygo Silva', country: 'Brasil', code: 'BRA', position: 'Delantero', rating: 86, rarity: 'Común', color: 'from-yellow-300 to-green-500', isShiny: false },

  // FRANCIA
  { id: 'fra-1', name: 'Kylian Mbappé', country: 'Francia', code: 'FRA', position: 'Delantero', rating: 96, rarity: 'Legendaria', color: 'from-blue-600 to-red-600', isShiny: true },
  { id: 'fra-2', name: 'Antoine Griezmann', country: 'Francia', code: 'FRA', position: 'Delantero', rating: 88, rarity: 'Especial', color: 'from-blue-600 to-red-500', isShiny: false },
  { id: 'fra-3', name: 'William Saliba', country: 'Francia', code: 'FRA', position: 'Defensa', rating: 86, rarity: 'Común', color: 'from-blue-500 to-blue-700', isShiny: false },
  { id: 'fra-4', name: 'Aurélien Tchouaméni', country: 'Francia', code: 'FRA', position: 'Centrocampista', rating: 85, rarity: 'Común', color: 'from-blue-500 to-blue-700', isShiny: false },

  // ESPAÑA
  { id: 'esp-1', name: 'Rodri Hernández', country: 'España', code: 'ESP', position: 'Centrocampista', rating: 93, rarity: 'Especial', color: 'from-red-600 to-yellow-500', isShiny: true },
  { id: 'esp-2', name: 'Pedri González', country: 'España', code: 'ESP', position: 'Centrocampista', rating: 88, rarity: 'Especial', color: 'from-red-600 to-yellow-500', isShiny: false },
  { id: 'esp-3', name: 'Lamine Yamal', country: 'España', code: 'ESP', position: 'Delantero', rating: 90, rarity: 'Legendaria', color: 'from-red-600 to-yellow-500', isShiny: true },
  { id: 'esp-4', name: 'Gavi', country: 'España', code: 'ESP', position: 'Centrocampista', rating: 85, rarity: 'Común', color: 'from-red-500 to-yellow-400', isShiny: false },

  // INGLATERRA
  { id: 'eng-1', name: 'Jude Bellingham', country: 'Inglaterra', code: 'ENG', position: 'Centrocampista', rating: 94, rarity: 'Legendaria', color: 'from-blue-800 to-slate-200', isShiny: true },
  { id: 'eng-2', name: 'Harry Kane', country: 'Inglaterra', code: 'ENG', position: 'Delantero', rating: 92, rarity: 'Especial', color: 'from-blue-800 to-slate-200', isShiny: false },
  { id: 'eng-3', name: 'Bukayo Saka', country: 'Inglaterra', code: 'ENG', position: 'Delantero', rating: 89, rarity: 'Especial', color: 'from-blue-700 to-slate-300', isShiny: false },
  { id: 'eng-4', name: 'Phil Foden', country: 'Inglaterra', code: 'ENG', position: 'Delantero', rating: 88, rarity: 'Común', color: 'from-blue-700 to-slate-300', isShiny: false },

  // PORTUGAL
  { id: 'por-1', name: 'Cristiano Ronaldo', country: 'Portugal', code: 'POR', position: 'Delantero', rating: 95, rarity: 'Legendaria', color: 'from-red-600 to-green-700', isShiny: true },
  { id: 'por-2', name: 'Bruno Fernandes', country: 'Portugal', code: 'POR', position: 'Centrocampista', rating: 90, rarity: 'Especial', color: 'from-red-600 to-green-700', isShiny: false },
  { id: 'por-3', name: 'Rafael Leão', country: 'Portugal', code: 'POR', position: 'Delantero', rating: 87, rarity: 'Común', color: 'from-red-500 to-green-600', isShiny: false },
  { id: 'por-4', name: 'Bernardo Silva', country: 'Portugal', code: 'POR', position: 'Centrocampista', rating: 89, rarity: 'Especial', color: 'from-red-500 to-green-600', isShiny: false },

  // LEYENDAS (MÁXIMA RARIDAD)
  { id: 'leg-1', name: 'Diego Maradona', country: 'Leyenda', code: 'LEG', position: 'Mediapunta', rating: 99, rarity: 'Histórica', color: 'from-yellow-500 via-amber-600 to-yellow-700', isShiny: true },
  { id: 'leg-2', name: 'Pelé', country: 'Leyenda', code: 'LEG', position: 'Delantero', rating: 99, rarity: 'Histórica', color: 'from-yellow-500 via-amber-600 to-yellow-700', isShiny: true },
  { id: 'leg-3', name: 'Zinedine Zidane', country: 'Leyenda', code: 'LEG', position: 'Mediocampista', rating: 97, rarity: 'Histórica', color: 'from-yellow-500 via-amber-600 to-yellow-700', isShiny: true },
  { id: 'leg-4', name: 'Ronaldinho', country: 'Leyenda', code: 'LEG', position: 'Delantero', rating: 97, rarity: 'Histórica', color: 'from-yellow-500 via-amber-600 to-yellow-700', isShiny: true },
];

export default function App() {
  // --- ESTADOS ---
  const [activeTab, setActiveTab] = useState('pack-opening'); // 'pack-opening' | 'album' | 'duplicates'
  const [ownedStickers, setOwnedStickers] = useState({}); // { [id]: cantidad_guardada }
  const [pastedStickers, setPastedStickers] = useState({}); // { [id]: boolean } (pegada en álbum)
  const [inventory, setInventory] = useState([]); // Listado para el inventario de repetidas / despegadas
  
  // Pack actual abierto
  const [currentPack, setCurrentPack] = useState([]);
  const [packRevealed, setPackRevealed] = useState([]); // Array de booleanos [f, f, f, f, f]
  const [isOpening, setIsOpening] = useState(false);
  const [packsOpenedCount, setPacksOpenedCount] = useState(0);
  const [freePacksAvailable, setFreePacksAvailable] = useState(3);
  
  // Filtro de álbum
  const [selectedAlbumTab, setSelectedAlbumTab] = useState('TODOS');
  
  // Efectos de sonido (Web Audio API) y Confeti
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiType, setConfettiType] = useState('stars'); // 'stars' | 'gold'
  const [message, setMessage] = useState(null); // Notificaciones en pantalla

  // Inicializar con sobres iniciales gratis
  useEffect(() => {
    // Cargar datos locales de prueba o iniciales si existieran
    const initialInventory = {};
    const initialPasted = {};
    STICKERS_DATA.forEach(s => {
      initialInventory[s.id] = 0;
      initialPasted[s.id] = false;
    });
    setOwnedStickers(initialInventory);
    setPastedStickers(initialPasted);
  }, []);

  // --- SÍNTESIS DE AUDIO (Efectos de sonido limpios sin URLs) ---
  const playSound = (type) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      if (type === 'rip') {
        // Sonido de abrir sobre (ruido blanco y ráfaga de tonos rápidos)
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } else if (type === 'card-flip') {
        // Sonido rápido de girar carta
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      } else if (type === 'paste') {
        // Sonido de pegatina o click satisfactorio
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.25);
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.25);
      } else if (type === 'legendary') {
        // Fanfarria brillante al salir algo brillante o legendario
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.setValueAtTime(554, audioCtx.currentTime + 0.1);
        osc.frequency.setValueAtTime(659, audioCtx.currentTime + 0.2);
        osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.3);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
      } else if (type === 'success') {
        // Sonido de éxito
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
        osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.3); // C6
        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
      }
    } catch (e) {
      console.log("AudioContext error: ", e);
    }
  };

  // --- DISPADOR DE CONFETI ---
  const triggerConfetti = (type = 'stars') => {
    setConfettiType(type);
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  // --- FUNCIÓN DE NOTIFICACIONES ---
  const triggerNotification = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  // --- GENERACIÓN DE SOBRE (PACK) ---
  const openNewPack = () => {
    if (freePacksAvailable <= 0) {
      triggerNotification("¡No tienes más sobres! Intercambia 5 repetidas para conseguir otro.", "error");
      return;
    }

    setIsOpening(true);
    setCurrentPack([]);
    setPackRevealed([false, false, false, false, false]);
    playSound('rip');

    // Descontar sobre
    setFreePacksAvailable(prev => prev - 1);

    setTimeout(() => {
      const generated = [];
      // Generar 5 cartas usando un algoritmo de peso por rareza
      for (let i = 0; i < 5; i++) {
        const rand = Math.random() * 100;
        let selectedRarity = 'Común';

        if (rand < 4) {
          selectedRarity = 'Histórica'; // 4% Leyendas
        } else if (rand < 15) {
          selectedRarity = 'Legendaria'; // 11% Estrellas Legendarias
        } else if (rand < 40) {
          selectedRarity = 'Especial'; // 25% Jugadores Especiales
        } else {
          selectedRarity = 'Común'; // 60% Comunes
        }

        // Filtrar por rareza disponible
        let pool = STICKERS_DATA.filter(s => s.rarity === selectedRarity);
        // Fallback por si la pool está vacía
        if (pool.length === 0) pool = STICKERS_DATA;

        // Seleccionar aleatoriamente
        const randomSticker = pool[Math.floor(Math.random() * pool.length)];
        generated.push(randomSticker);
      }

      setCurrentPack(generated);
      setIsOpening(false);
      setPacksOpenedCount(prev => prev + 1);

      // Revisar si hay alguna Leyenda o carta Histórica en el sobre para fanfarria extra
      const hasUltraRare = generated.some(s => s.rarity === 'Histórica' || s.rarity === 'Legendaria');
      if (hasUltraRare) {
        setTimeout(() => {
          playSound('legendary');
          triggerConfetti('gold');
        }, 500);
      }
    }, 800);
  };

  // Revelar una carta del sobre
  const revealCard = (index) => {
    if (packRevealed[index]) return;
    
    playSound('card-flip');
    const updated = [...packRevealed];
    updated[index] = true;
    setPackRevealed(updated);

    // Guardar la carta en el inventario/propiedad del usuario
    const card = currentPack[index];
    setOwnedStickers(prev => {
      const currentAmount = prev[card.id] || 0;
      return {
        ...prev,
        [card.id]: currentAmount + 1
      };
    });

    // Si es una carta nueva súper épica avisamos
    if (card.rarity === 'Histórica') {
      triggerNotification(`¡CONSEGUISTE A LA LEYENDA: ${card.name}! 🌟`, 'legendary');
    }
  };

  // Revelar todo el sobre de golpe
  const revealAll = () => {
    currentPack.forEach((_, idx) => {
      if (!packRevealed[idx]) {
        setTimeout(() => {
          revealCard(idx);
        }, idx * 150);
      }
    });
  };

  // --- CONTROL DE ÁLBUM ---
  // Pegar una estampita individualmente
  const pasteSticker = (id) => {
    const amount = ownedStickers[id] || 0;
    if (amount <= 0) return;
    if (pastedStickers[id]) return;

    playSound('paste');
    
    // Marcar como pegada
    setPastedStickers(prev => ({ ...prev, [id]: true }));
    // Descontar una unidad del inventario para la pegatina
    setOwnedStickers(prev => ({ ...prev, [id]: prev[id] - 1 }));

    triggerNotification("¡Estampita pegada en el álbum! 📌");

    // Revisar si ya completó el álbum completo
    const allPasted = STICKERS_DATA.every(s => s.id === id ? true : pastedStickers[s.id]);
    if (allPasted) {
      setTimeout(() => {
        playSound('success');
        triggerConfetti('stars');
        triggerNotification("¡¡COMPLETASTE EL ÁLBUM ENTERO!! Eres una leyenda viviente 🏆🏆🏆", 'legendary');
      }, 600);
    }
  };

  // Pegar todas las estampitas disponibles automáticamente
  const pasteAllAvailable = () => {
    let pastedCount = 0;
    const newPasted = { ...pastedStickers };
    const newOwned = { ...ownedStickers };

    STICKERS_DATA.forEach(sticker => {
      if (!newPasted[sticker.id] && newOwned[sticker.id] > 0) {
        newPasted[sticker.id] = true;
        newOwned[sticker.id] = newOwned[sticker.id] - 1;
        pastedCount++;
      }
    });

    if (pastedCount > 0) {
      playSound('success');
      setPastedStickers(newPasted);
      setOwnedStickers(newOwned);
      triggerNotification(`¡Has pegado ${pastedCount} estampitas nuevas! ⚡`);
      
      // Comprobar finalización
      const isAlbumComplete = STICKERS_DATA.every(s => newPasted[s.id]);
      if (isAlbumComplete) {
        triggerConfetti('stars');
      }
    } else {
      triggerNotification("No tienes estampitas nuevas disponibles para pegar.", "error");
    }
  };

  // --- CÁLCULO DE ESTADÍSTICAS ---
  const totalStickersCount = STICKERS_DATA.length;
  const uniquePastedCount = STICKERS_DATA.filter(s => pastedStickers[s.id]).length;
  const progressPercentage = Math.round((uniquePastedCount / totalStickersCount) * 100) || 0;

  // Repetidas listas para intercambiar (Cualquier cromo que poseas en exceso que no esté pegado o sea extra)
  // Nota: Las repetidas reales son la cantidad total que posees menos si ya lo pegaste (que resta 1).
  const getDuplicatesList = () => {
    let list = [];
    STICKERS_DATA.forEach(s => {
      const owned = ownedStickers[s.id] || 0;
      // Si tenemos más de 1, o si tenemos 1 pero ya está pegada en el álbum, es repetida.
      let duplicates = 0;
      if (pastedStickers[s.id]) {
        duplicates = owned; // Toda cantidad en owned es repetida porque ya está pegada
      } else {
        duplicates = Math.max(0, owned - 1); // Deja 1 para poder pegarla, el resto es repetida
      }

      if (duplicates > 0) {
        list.push({
          sticker: s,
          count: duplicates
        });
      }
    });
    return list;
  };

  const duplicatesList = getDuplicatesList();
  const totalDuplicatesCount = duplicatesList.reduce((acc, curr) => acc + curr.count, 0);

  // --- FUNCIÓN DE INTERCAMBIO (RECYCLING) ---
  const tradeDuplicates = () => {
    if (totalDuplicatesCount < 5) {
      triggerNotification("Necesitas al menos 5 repetidas para canjear un sobre.", "error");
      return;
    }

    let neededToTrade = 5;
    const newOwned = { ...ownedStickers };

    // Descontar 5 repetidas
    for (const item of duplicatesList) {
      const stickerId = item.sticker.id;
      const availableDupes = item.count;
      const toRemove = Math.min(neededToTrade, availableDupes);

      newOwned[stickerId] = newOwned[stickerId] - toRemove;
      neededToTrade -= toRemove;

      if (neededToTrade === 0) break;
    }

    setOwnedStickers(newOwned);
    setFreePacksAvailable(prev => prev + 1);
    playSound('success');
    triggerNotification("¡Canje exitoso! Recibiste 1 Sobre Dorado de Leyendas 🌟");
  };

  // Compra rápida de sobres por diversión
  const claimFreePacks = () => {
    setFreePacksAvailable(prev => prev + 3);
    playSound('success');
    triggerNotification("¡Recibiste 3 sobres gratis de cortesía! ⚽");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden selection:bg-yellow-500 selection:text-slate-950">
      
      {/* Fondo Decorativo Estilo Catar / Mundial */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-purple-900/40 via-emerald-900/10 to-transparent pointer-events-none" />
      
      {/* --- CONFETTI ANIMADO --- */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex justify-center items-center">
          <div className="relative w-full h-full">
            {[...Array(60)].map((_, i) => {
              const randX = Math.random() * 100;
              const randDelay = Math.random() * 3;
              const size = Math.random() * 12 + 8;
              const color = confettiType === 'gold' 
                ? 'bg-amber-400' 
                : ['bg-sky-400', 'bg-yellow-400', 'bg-emerald-400', 'bg-red-400', 'bg-purple-400'][Math.floor(Math.random() * 5)];
              return (
                <div 
                  key={i} 
                  className={`absolute rounded-full animate-bounce ${color}`}
                  style={{
                    left: `${randX}%`,
                    top: `-10px`,
                    width: `${size}px`,
                    height: `${size}px`,
                    opacity: 0.8,
                    animation: `fall ${Math.random() * 2 + 2}s linear infinite`,
                    animationDelay: `${randDelay}s`
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* --- NOTIFICACIÓN INTERNA --- */}
      {message && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className={`px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-semibold text-sm md:text-base border ${
            message.type === 'error' 
              ? 'bg-red-900/90 border-red-500 text-red-200' 
              : message.type === 'legendary'
              ? 'bg-yellow-950/95 border-amber-400 text-amber-200'
              : 'bg-emerald-950/90 border-emerald-500 text-emerald-200'
          }`}>
            <Sparkles className={message.type === 'legendary' ? 'text-amber-400 animate-spin' : 'text-current'} size={20} />
            {message.text}
          </div>
        </div>
      )}

      {/* --- HEADER --- */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo / Título */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-amber-400 to-yellow-600 p-2.5 rounded-xl shadow-lg shadow-yellow-500/10">
              <Trophy className="text-slate-950" size={26} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-200 to-emerald-400">
                Álbum de Estrellas Mundialistas
              </h1>
              <p className="text-xs text-slate-400">Consigue cromos, abre sobres e intercambia duplicados</p>
            </div>
          </div>

          {/* Estado de Controles Rápidos */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            
            {/* Indicador de sobres */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-1.5 flex items-center gap-2">
              <Package className="text-amber-400" size={18} />
              <span className="text-xs text-amber-200 font-medium">Sobres:</span>
              <span className="font-bold text-amber-400">{freePacksAvailable}</span>
            </div>

            {/* Alternar Sonido */}
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition border border-slate-700 text-slate-300 hover:text-white"
              title={soundEnabled ? "Silenciar" : "Activar Sonido"}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
          </div>

        </div>
      </header>

      {/* --- DASHBOARD / PANEL DE CONTROL DE PROGRESO --- */}
      <section className="max-w-6xl mx-auto px-4 mt-6">
        <div className="bg-gradient-to-r from-slate-900 to-slate-900/90 border border-slate-800/80 rounded-2xl p-4 md:p-6 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            {/* Barra de Progreso del Álbum */}
            <div className="md:col-span-2 space-y-3">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Progreso del Álbum</h3>
                  <p className="text-2xl md:text-3xl font-black text-slate-100 flex items-baseline gap-2">
                    {uniquePastedCount} <span className="text-sm text-slate-500 font-normal">de {totalStickersCount} Estampitas Pegadas</span>
                  </p>
                </div>
                <span className="text-amber-400 font-black text-2xl">{progressPercentage}%</span>
              </div>
              
              <div className="h-4 bg-slate-850 rounded-full overflow-hidden p-0.5 border border-slate-800/60">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-yellow-400 to-amber-500 transition-all duration-700 relative overflow-hidden"
                  style={{ width: `${progressPercentage}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Estadísticas de Sobres y Repetidas */}
            <div className="flex justify-between md:justify-around gap-4 border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 pl-0 md:pl-6">
              <div className="text-center">
                <p className="text-xs text-slate-400 font-medium uppercase">Sobres Abiertos</p>
                <p className="text-2xl font-bold text-sky-400 mt-1">{packsOpenedCount}</p>
              </div>
              
              <div className="text-center">
                <p className="text-xs text-slate-400 font-medium uppercase">Duplicados Totales</p>
                <p className="text-2xl font-bold text-pink-400 mt-1">{totalDuplicatesCount}</p>
              </div>

              <div className="text-center">
                <p className="text-xs text-slate-400 font-medium uppercase">Leyendas</p>
                <p className="text-2xl font-bold text-amber-400 mt-1 flex items-center justify-center gap-1">
                  {STICKERS_DATA.filter(s => s.rarity === 'Histórica' && pastedStickers[s.id]).length}
                  <span className="text-xs text-slate-500">/ 4</span>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- MENÚ DE PESTAÑAS (NAVEGACIÓN PRINCIPAL) --- */}
      <nav className="max-w-6xl mx-auto px-4 mt-6">
        <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800 gap-1">
          
          <button
            onClick={() => setActiveTab('pack-opening')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold transition text-xs md:text-sm ${
              activeTab === 'pack-opening' 
                ? 'bg-amber-500 text-slate-950 shadow-lg' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
            }`}
          >
            <Package size={18} />
            <span>ABRIR SOBRES</span>
          </button>

          <button
            onClick={() => setActiveTab('album')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold transition text-xs md:text-sm ${
              activeTab === 'album' 
                ? 'bg-amber-500 text-slate-950 shadow-lg' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
            }`}
          >
            <BookOpen size={18} />
            <span>VER ÁLBUM</span>
          </button>

          <button
            onClick={() => setActiveTab('duplicates')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold transition text-xs md:text-sm relative ${
              activeTab === 'duplicates' 
                ? 'bg-amber-500 text-slate-950 shadow-lg' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
            }`}
          >
            <RefreshCw size={18} />
            <span>REPETIDAS</span>
            {totalDuplicatesCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {totalDuplicatesCount}
              </span>
            )}
          </button>

        </div>
      </nav>

      {/* --- SECCIONES PRINCIPALES --- */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* ================= PESTAÑA 1: ABRIR SOBRES ================= */}
        {activeTab === 'pack-opening' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Tablero del Sobre de Estampitas */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Columna Izquierda: Sobre Interactivo */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-6">
                <h3 className="text-lg font-bold text-amber-400 uppercase tracking-widest">Tienda Oficial</h3>
                
                {/* Visual del Sobre de Estampitas */}
                <div className="relative group mx-auto w-56 h-80 flex items-center justify-center perspective-1000">
                  
                  {/* Sobre sellado o vacío */}
                  <div className={`w-full h-full bg-gradient-to-br from-amber-600 via-amber-400 to-yellow-600 rounded-2xl shadow-2xl p-4 flex flex-col justify-between items-center relative overflow-hidden transition-all duration-500 border-2 border-yellow-300 ${
                    freePacksAvailable === 0 ? 'opacity-40 grayscale' : 'hover:scale-105 hover:shadow-yellow-500/15 cursor-pointer'
                  } ${isOpening ? 'scale-95 rotate-3' : ''}`}>
                    
                    {/* Efectos brillantes de fondo */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_70%)] animate-pulse" />
                    
                    {/* Sello de Oro de la FIFA / Mundial */}
                    <div className="border border-yellow-200/50 w-full h-full rounded-xl flex flex-col justify-between items-center p-3 relative z-10">
                      
                      {/* Cabecera del sobre */}
                      <div className="text-center">
                        <span className="text-[10px] tracking-widest text-amber-950 font-black uppercase bg-yellow-200/90 px-2 py-0.5 rounded-full">
                          EDICIÓN ESPECIAL
                        </span>
                        <h4 className="text-slate-950 font-black text-lg mt-1 tracking-tight leading-none">WORLD STARS</h4>
                      </div>

                      {/* Icono Principal */}
                      <div className="w-20 h-20 bg-slate-950 rounded-full flex items-center justify-center border-4 border-yellow-300 shadow-xl relative">
                        <Trophy className="text-yellow-400 animate-pulse" size={40} />
                        <Sparkles className="absolute top-1 right-1 text-white animate-spin" size={14} />
                      </div>

                      {/* Pie del sobre */}
                      <div className="text-center w-full space-y-1">
                        <div className="text-slate-950 font-bold text-xs">CONTIENE 5 ESTAMPITAS</div>
                        <div className="text-[9px] text-amber-900 font-semibold uppercase">Estampitas Holográficas Aleatorias</div>
                      </div>

                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={openNewPack}
                    disabled={freePacksAvailable === 0 || isOpening}
                    className={`w-full py-4 px-6 rounded-xl font-black text-lg uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 shadow-xl ${
                      freePacksAvailable === 0 || isOpening
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                        : 'bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 text-slate-950 hover:shadow-yellow-500/20 active:scale-95'
                    }`}
                  >
                    {isOpening ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-slate-950" />
                        <span>Abriendo Sobre...</span>
                      </>
                    ) : (
                      <>
                        <Package size={22} />
                        <span>Abrir Sobre Dorado</span>
                      </>
                    )}
                  </button>

                  {/* Consigue más gratis */}
                  <div className="pt-2">
                    <button
                      onClick={claimFreePacks}
                      className="text-xs text-amber-400 hover:text-amber-300 underline font-semibold transition"
                    >
                      ¡Quiero más sobres gratis de cortesía! 🎁
                    </button>
                  </div>
                </div>

              </div>

              {/* Columna Derecha: El contenido del Sobre Abierto */}
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between min-h-[450px]">
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-100">Contenido del Sobre</h3>
                      <p className="text-xs text-slate-400">Toca las cartas para darlas vuelta y revelarlas</p>
                    </div>
                    {currentPack.length > 0 && currentPack.some((_, i) => !packRevealed[i]) && (
                      <button
                        onClick={revealAll}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                      >
                        <Sparkles size={14} className="text-yellow-400" />
                        <span>Revelar Todo</span>
                      </button>
                    )}
                  </div>

                  {currentPack.length === 0 ? (
                    // Estado Inicial
                    <div className="flex flex-col items-center justify-center py-16 text-slate-500 space-y-4">
                      <div className="p-4 bg-slate-950 rounded-full border border-slate-800">
                        <Compass className="text-slate-600 animate-spin" size={48} />
                      </div>
                      <p className="text-sm font-medium text-center max-w-xs">
                        Aún no has abierto ningún sobre en esta sesión. ¡Haz click en "Abrir Sobre Dorado" para comenzar la diversión!
                      </p>
                    </div>
                  ) : (
                    // Lista de 5 Estampitas Generadas
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 pt-4">
                      {currentPack.map((sticker, idx) => {
                        const isRevealed = packRevealed[idx];
                        
                        return (
                          <div 
                            key={idx} 
                            onClick={() => revealCard(idx)}
                            className="aspect-[3/4] cursor-pointer group relative perspective-1000 w-full"
                          >
                            <div className={`w-full h-full transition-transform duration-500 transform-style-3d relative ${
                              isRevealed ? 'rotate-y-180' : ''
                            }`}>
                              
                              {/* PARTE TRASERA DE LA CARTA (Sellada) */}
                              <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-amber-700 to-amber-900 border-2 border-amber-500 rounded-xl flex flex-col justify-between p-3 backface-hidden shadow-md group-hover:shadow-amber-500/10">
                                <div className="text-center font-black text-[10px] text-amber-300 tracking-wider">MUNDIAL</div>
                                <div className="my-auto mx-auto w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/30">
                                  <Trophy className="text-amber-500" size={20} />
                                </div>
                                <div className="text-center font-bold text-[9px] text-amber-400">TOCA PARA REVELAR</div>
                              </div>

                              {/* PARTE DELANTERA DE LA CARTA (Revelada) */}
                              <div className={`absolute inset-0 w-full h-full rotate-y-180 backface-hidden rounded-xl border-2 flex flex-col justify-between p-2 shadow-lg ${
                                sticker.isShiny 
                                  ? 'border-yellow-400 bg-gradient-to-b via-slate-900 animate-pulse' 
                                  : 'border-slate-700 bg-slate-950'
                              }`}>
                                
                                {/* Decoración de carta Holográfica brillante */}
                                {sticker.isShiny && (
                                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent mix-blend-overlay pointer-events-none rounded-xl" />
                                )}

                                {/* Cabecera de la Estampita */}
                                <div className="flex justify-between items-center">
                                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                    sticker.rarity === 'Histórica' 
                                      ? 'bg-amber-500 text-slate-950' 
                                      : sticker.rarity === 'Legendaria'
                                      ? 'bg-purple-500 text-white'
                                      : sticker.rarity === 'Especial'
                                      ? 'bg-sky-500 text-slate-950'
                                      : 'bg-slate-700 text-slate-300'
                                  }`}>
                                    {sticker.rarity}
                                  </span>
                                  <span className="text-xs font-black text-slate-400">{sticker.code}</span>
                                </div>

                                {/* Cuerpo/Imagen representativa */}
                                <div className="my-2 flex flex-col items-center justify-center relative">
                                  
                                  {/* Avatar de Silueta o Cromo */}
                                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${sticker.color} flex items-center justify-center text-white font-black text-xl shadow-inner relative z-10`}>
                                    {sticker.name.split(' ').map(n => n[0]).join('')}
                                    {sticker.isShiny && (
                                      <Star className="absolute -top-1 -right-1 text-yellow-300 fill-yellow-300 animate-spin" size={12} />
                                    )}
                                  </div>

                                  {/* Destellos de fondo */}
                                  {sticker.isShiny && (
                                    <div className="absolute inset-0 w-20 h-20 -top-3 -left-3 bg-yellow-500/20 blur-xl rounded-full pointer-events-none" />
                                  )}
                                </div>

                                {/* Pie con Datos del Jugador */}
                                <div className="text-center space-y-0.5">
                                  <div className="text-xs font-black truncate text-slate-100">{sticker.name}</div>
                                  <div className="text-[9px] text-slate-400 font-medium">{sticker.position}</div>
                                  
                                  {/* Atributo/Media */}
                                  <div className="flex items-center justify-center gap-1 pt-1 border-t border-slate-850 mt-1">
                                    <Zap className="text-amber-400" size={10} />
                                    <span className="text-[10px] font-bold text-slate-300">MEDIA: {sticker.rating}</span>
                                  </div>
                                </div>

                              </div>

                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>

                {/* Acciones de Álbum rápido tras abrir */}
                {currentPack.length > 0 && (
                  <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row gap-3 justify-between items-center">
                    <p className="text-xs text-slate-400 text-center sm:text-left">
                      💡 Todas las estampitas reveladas han sido enviadas a tu inventario temporal. ¡Pégalas en el álbum!
                    </p>
                    <button
                      onClick={() => {
                        pasteAllAvailable();
                        setActiveTab('album');
                      }}
                      className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider transition shadow-lg flex items-center gap-2 w-full sm:w-auto justify-center"
                    >
                      <Plus size={16} />
                      <span>Pegar Todo en el Álbum</span>
                    </button>
                  </div>
                )}

              </div>

            </div>

            {/* Raridades informativas */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4">Tabla de Raridades y Probabilidades</h4>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-850 flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50" />
                  <div>
                    <p className="text-xs font-bold text-slate-300">Histórica (Leyenda)</p>
                    <p className="text-[10px] text-slate-500">4% de probabilidad de aparición</p>
                  </div>
                </div>

                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-850 flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
                  <div>
                    <p className="text-xs font-bold text-slate-300">Legendaria (Shiny)</p>
                    <p className="text-[10px] text-slate-500">11% de probabilidad de aparición</p>
                  </div>
                </div>

                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-850 flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-sky-500 shadow-lg shadow-sky-500/50" />
                  <div>
                    <p className="text-xs font-bold text-slate-300">Especial</p>
                    <p className="text-[10px] text-slate-500">25% de probabilidad de aparición</p>
                  </div>
                </div>

                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-850 flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-slate-500 shadow-lg shadow-slate-500/50" />
                  <div>
                    <p className="text-xs font-bold text-slate-300">Común</p>
                    <p className="text-[10px] text-slate-500">60% de probabilidad de aparición</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ================= PESTAÑA 2: EL ÁLBUM ================= */}
        {activeTab === 'album' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Cabecera del Álbum */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 p-4 rounded-xl border border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  <BookOpen size={22} className="text-amber-400" />
                  <span>Álbum Oficial de Estampitas</span>
                </h2>
                <p className="text-xs text-slate-400">Revisa qué cromos tienes guardados y pégalos en sus casillas correspondientes</p>
              </div>
              
              <div className="flex gap-2 w-full md:w-auto">
                <button
                  onClick={pasteAllAvailable}
                  className="flex-1 md:flex-none px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                >
                  <Plus size={16} />
                  <span>Pegar Todo</span>
                </button>
              </div>
            </div>

            {/* Sub-Navegación por Países/Secciones */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-800">
              {['TODOS', 'ARG', 'BRA', 'FRA', 'ESP', 'ENG', 'POR', 'LEG'].map((section) => {
                const label = section === 'LEG' ? '⭐ LEYENDAS' : section;
                const isActive = selectedAlbumTab === section;

                return (
                  <button
                    key={section}
                    onClick={() => setSelectedAlbumTab(section)}
                    className={`px-3 py-1.5 rounded-lg font-extrabold text-xs transition ${
                      isActive 
                        ? 'bg-amber-500 text-slate-950 shadow' 
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* GRILLA DE ESTAMPITAS EN EL ÁLBUM */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {STICKERS_DATA
                .filter(s => selectedAlbumTab === 'TODOS' || s.code === selectedAlbumTab)
                .map((sticker) => {
                  const isPasted = pastedStickers[sticker.id];
                  const amountInInventory = ownedStickers[sticker.id] || 0;
                  const canPaste = amountInInventory > 0 && !isPasted;

                  return (
                    <div 
                      key={sticker.id}
                      className={`relative aspect-[3/4] rounded-xl border-2 transition-all duration-300 flex flex-col justify-between p-3 ${
                        isPasted 
                          ? sticker.isShiny
                            ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-yellow-400 shadow-md shadow-yellow-500/5'
                            : 'bg-slate-950 border-slate-700 shadow'
                          : 'bg-slate-900/40 border-dashed border-slate-800'
                      }`}
                    >
                      {/* Cromo Pegado en el Álbum */}
                      {isPasted ? (
                        <>
                          {/* Brillo para Shiny */}
                          {sticker.isShiny && (
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-xl" />
                          )}

                          {/* Cabecera */}
                          <div className="flex justify-between items-center text-[9px] font-bold">
                            <span className={`px-1 rounded ${
                              sticker.rarity === 'Histórica' 
                                ? 'bg-amber-500 text-slate-950' 
                                : sticker.rarity === 'Legendaria'
                                ? 'bg-purple-500 text-white'
                                : 'bg-slate-800 text-slate-400'
                            }`}>
                              {sticker.rarity}
                            </span>
                            <span className="text-slate-500 font-extrabold">{sticker.code}</span>
                          </div>

                          {/* Representación Visual */}
                          <div className="my-auto flex flex-col items-center">
                            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${sticker.color} flex items-center justify-center text-white font-black text-sm shadow-md relative`}>
                              {sticker.name.split(' ').map(n => n[0]).join('')}
                              {sticker.isShiny && (
                                <Star className="absolute -top-1 -right-1 text-yellow-300 fill-yellow-300" size={10} />
                              )}
                            </div>
                            <div className="text-[10px] font-black text-slate-100 truncate w-full text-center mt-2">
                              {sticker.name}
                            </div>
                            <div className="text-[8px] text-slate-500 font-medium">
                              {sticker.position}
                            </div>
                          </div>

                          {/* Pie */}
                          <div className="text-[9px] font-bold text-slate-400 text-center border-t border-slate-850 pt-1 flex items-center justify-center gap-0.5">
                            <Zap className="text-amber-500" size={8} />
                            <span>MEDIA: {sticker.rating}</span>
                          </div>
                        </>
                      ) : (
                        /* Casilla Vacía en el Álbum */
                        <div className="absolute inset-0 flex flex-col justify-between p-3">
                          
                          {/* Cabecera del hueco */}
                          <div className="flex justify-between items-center text-[9px] font-bold text-slate-600">
                            <span>{sticker.rarity}</span>
                            <span>{sticker.code}</span>
                          </div>

                          {/* Silueta central */}
                          <div className="my-auto flex flex-col items-center justify-center">
                            <div className="w-12 h-12 rounded-full border border-slate-800/80 bg-slate-950/20 flex items-center justify-center text-slate-700">
                              <Trophy size={18} />
                            </div>
                            <div className="text-[10px] font-bold text-slate-600 truncate w-full text-center mt-2">
                              {sticker.name}
                            </div>
                          </div>

                          {/* Botón interactivo para Pegarla si la tienes */}
                          <div className="pt-1">
                            {canPaste ? (
                              <button
                                onClick={() => pasteSticker(sticker.id)}
                                className="w-full py-1.5 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-[9px] rounded uppercase tracking-wider transition-all duration-200 animate-pulse flex items-center justify-center gap-1"
                              >
                                <Plus size={10} />
                                <span>Pegar</span>
                              </button>
                            ) : (
                              <div className="text-[9px] font-bold text-slate-600 text-center uppercase">
                                Faltante
                              </div>
                            )}
                          </div>

                        </div>
                      )}

                      {/* Insignia indicadora de existencias adicionales despegadas */}
                      {amountInInventory > 0 && (
                        <span className="absolute -top-2 -right-2 bg-emerald-500 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                          +{amountInInventory}
                        </span>
                      )}

                    </div>
                  );
                })}
            </div>

          </div>
        )}

        {/* ================= PESTAÑA 3: DUPLICADOS E INTERCAMBIO ================= */}
        {activeTab === 'duplicates' && (
          <div className="space-y-6 animate-fadeIn">
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                    <RefreshCw className="text-pink-500" size={22} />
                    <span>Sistema de Reciclaje de Duplicados</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Cambia 5 estampitas repetidas de tu inventario por un **Sobre Dorado Nuevo** listo para abrir.
                  </p>
                </div>

                {/* Acción de canje */}
                <button
                  onClick={tradeDuplicates}
                  disabled={totalDuplicatesCount < 5}
                  className={`px-6 py-3.5 rounded-xl font-black text-xs md:text-sm uppercase tracking-wider transition shadow-lg flex items-center gap-2 ${
                    totalDuplicatesCount < 5
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      : 'bg-gradient-to-r from-pink-500 to-rose-600 text-white hover:shadow-pink-500/10 active:scale-95'
                  }`}
                >
                  <RefreshCw size={16} />
                  <span>Canjear 5 Repetidas por 1 Sobre</span>
                </button>
              </div>

              {/* Barra de progreso de reciclaje */}
              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-400">
                  <span>Progreso de Reciclaje:</span>
                  <span>{totalDuplicatesCount} / 5</span>
                </div>
                <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800/60">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-300"
                    style={{ width: `${Math.min(100, (totalDuplicatesCount / 5) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Listado de Repetidas Disponibles */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest">Tus Estampitas Duplicadas ({totalDuplicatesCount})</h4>
              
              {duplicatesList.length === 0 ? (
                <div className="bg-slate-900/40 border border-slate-800 border-dashed rounded-2xl p-12 text-center text-slate-500 space-y-2">
                  <Layers size={36} className="mx-auto text-slate-700" />
                  <p className="text-sm font-semibold">No tienes estampitas repetidas de momento</p>
                  <p className="text-xs">¡Abre más sobres en la tienda para conseguir duplicados!</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
                  {duplicatesList.map(({ sticker, count }) => (
                    <div 
                      key={sticker.id}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col justify-between items-center text-center relative"
                    >
                      {/* Burbuja de cantidad repetidas */}
                      <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[11px] font-black w-6 h-6 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        x{count}
                      </span>

                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${sticker.color} flex items-center justify-center text-white font-black text-xs shadow`}>
                        {sticker.name.split(' ').map(n => n[0]).join('')}
                      </div>

                      <div className="mt-2 text-[11px] font-bold text-slate-100 truncate w-full">
                        {sticker.name}
                      </div>
                      
                      <div className="text-[9px] text-slate-500 font-semibold uppercase mt-0.5">
                        {sticker.code}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </main>

      {/* --- PIE DE PÁGINA --- */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 mt-12 text-center text-xs text-slate-500 space-y-3">
        <div className="flex justify-center gap-6">
          <div className="flex items-center gap-1.5">
            <Award size={14} className="text-amber-500" />
            <span>Colección Mundialista Oficial</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-purple-500" />
            <span>Leyendas del Fútbol</span>
          </div>
        </div>
        <p>© {new Date().getFullYear()} - El Álbum de tus Estrellas de Qatar & Más. Desarrollado con ❤️ para coleccionistas.</p>
      </footer>

    </div>
  );
}