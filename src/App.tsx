/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  ExternalLink, 
  Smartphone, 
  MoreVertical, 
  PlusSquare, 
  Copy, 
  Check, 
  Info 
} from 'lucide-react';

export default function App() {
  const [copied, setCopied] = useState(false);
  const appUrl = "protocolo-regulacao.vercel.app";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${appUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      // Fallback for browsers that don't support clipboard API in iframes
      const textArea = document.createElement("textarea");
      textArea.value = `https://${appUrl}`;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch (copyErr) {
        console.error('Falha ao copiar', copyErr);
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center py-12 px-5 w-full selection:bg-gold/30">
      {/* Background Decorative Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-default/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md flex flex-col gap-10 relative z-10"
      >
        
        {/* 1. HEADER */}
        <header className="flex flex-col items-center text-center gap-5 mt-4">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
            className="bg-gold/10 p-4 rounded-full border border-gold/20 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
          >
            <CheckCircle2 size={44} className="text-gold" strokeWidth={2.5} />
          </motion.div>
          <div className="flex flex-col gap-3">
            <h1 className="font-serif text-[32px] leading-[1.2] font-semibold text-white">
              Sua jornada começa agora, <span className="text-gold italic block mt-1">Guerreira</span>
            </h1>
            <p className="text-slate-300 text-[17px] font-light mt-1">
              Seu acesso ao Protocolo de Regulação está liberado.
            </p>
          </div>
        </header>

        {/* 2. CARD CENTRAL */}
        <section className="bg-purple-dark border border-purple-default/40 rounded-[28px] p-7 shadow-2xl flex flex-col items-center text-center gap-7 relative overflow-hidden group">
          {/* Brilho decorativo de fundo */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-purple-default blur-[80px] opacity-40 pointer-events-none group-hover:opacity-50 transition-opacity duration-500"></div>

          <div className="relative z-10 flex flex-col gap-2 w-full">
            <h2 className="font-serif text-[26px] text-white font-medium">
              Acesse seu Protocolo
            </h2>
            <p className="text-purple-100/80 text-[15px] leading-relaxed px-2">
              Salve este link nos favoritos do seu celular para acessar sempre que quiser.
            </p>
          </div>

          {/* Botão Principal */}
          <a
            href={`https://${appUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-gold text-dark font-bold text-lg py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(212,175,55,0.35)] active:scale-95 shadow-[0_8px_25px_rgba(212,175,55,0.25)] relative z-10"
          >
            Abrir o Protocolo agora
            <ExternalLink size={22} strokeWidth={2.5} />
          </a>

          {/* Link Copiável */}
          <div className="w-full relative z-10">
            <button
              onClick={handleCopy}
              className="w-full flex items-center justify-between bg-dark/60 border border-purple-default/30 rounded-xl p-4 hover:bg-dark/80 hover:border-gold/30 transition-all duration-300 active:scale-[0.98]"
            >
              <span className="text-gold/90 text-sm font-medium tracking-wide truncate">
                {appUrl}
              </span>
              <div className="bg-white/5 p-2 rounded-md">
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Check size={18} className="text-emerald-400" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Copy size={18} className="text-gold/70" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </button>
            <AnimatePresence>
              {copied && (
                <motion.span 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-emerald-400 text-xs font-medium mt-2 block"
                >
                  Link copiado para a área de transferência!
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Aviso Importante */}
          <div className="w-full bg-white/5 border border-white/10 rounded-xl p-4 flex items-start gap-3 mt-2 text-left">
            <Info size={18} className="text-gold/70 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-[15px] leading-tight">
                Guarde este link. É seu acesso permanente.
              </span>
              <span className="text-slate-300 text-[14px]">
                Não recebeu o email? Verifique o spam.
              </span>
            </div>
          </div>
        </section>

        {/* 3. INSTRUÇÕES */}
        <section className="flex flex-col gap-5 mt-2">
          <h3 className="font-serif text-[22px] text-gold font-medium text-center">
            Como salvar nos favoritos
          </h3>
          
          <div className="flex flex-col gap-3">
            {[
              { icon: Smartphone, title: "Passo 1", text: "Abra o link acima no seu celular" },
              { icon: MoreVertical, title: "Passo 2", text: "Toque nos 3 pontinhos do navegador" },
              { icon: PlusSquare, title: "Passo 3", text: "Selecione \"Adicionar à tela inicial\"" }
            ].map((step, idx) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + (idx * 0.1) }}
                className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 transition-all duration-300 hover:bg-white/10"
              >
                <div className="bg-purple-default/20 p-2.5 rounded-xl text-purple-100">
                  <step.icon size={24} />
                </div>
                <p className="text-[15px] text-slate-300">
                  <strong className="text-white font-semibold">{step.title}:</strong> {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. RODAPÉ */}
        <footer className="mt-8 text-center pb-6">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 1, duration: 1 }}
            className="font-serif italic text-gold text-[19px] leading-relaxed px-4"
          >
            "A sombra não é um monstro.<br/>
            É o reservatório da sua vitalidade."
          </motion.p>
        </footer>

      </motion.div>
    </div>
  );
}
