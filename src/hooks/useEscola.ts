import { useState, useEffect } from 'react';
import { Escola, TipoEnsino, Turno } from '../types';

const STORAGE_KEY = 'escola-dados';

const escolaInicial: Escola = {
  nome: '',
  cnpj: '',
  codigoInep: '',
  email: '',
  telefone: '',
  endereco: {
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: '',
    cep: ''
  },
  tiposEnsino: [],
  turnos: [],
  diretor: '',
  viceDiretor: ''
};

export function useEscola() {
  const [escola, setEscola] = useState<Escola>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return escolaInicial;
      }
    }
    return escolaInicial;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(escola));
  }, [escola]);

  const atualizarEscola = (dados: Partial<Escola>) => {
    setEscola(prev => ({ ...prev, ...dados }));
  };

  const toggleTipoEnsino = (tipo: TipoEnsino) => {
    setEscola(prev => {
      const tipos = prev.tiposEnsino.includes(tipo)
        ? prev.tiposEnsino.filter(t => t !== tipo)
        : [...prev.tiposEnsino, tipo];
      return { ...prev, tiposEnsino: tipos };
    });
  };

  const toggleTurno = (turno: Turno['tipo']) => {
    setEscola(prev => {
      const existe = prev.turnos.find(t => t.tipo === turno);
      if (existe) {
        return { ...prev, turnos: prev.turnos.filter(t => t.tipo !== turno) };
      } else {
        const novoTurno: Turno = {
          tipo: turno,
          horaInicio: turno === 'manha' ? '07:00' : turno === 'tarde' ? '13:00' : turno === 'noite' ? '19:00' : '07:00',
          horaFim: turno === 'manha' ? '12:00' : turno === 'tarde' ? '18:00' : turno === 'noite' ? '22:30' : '16:00',
          ativo: true
        };
        return { ...prev, turnos: [...prev.turnos, novoTurno] };
      }
    });
  };

  const atualizarTurno = (tipo: Turno['tipo'], dados: Partial<Turno>) => {
    setEscola(prev => ({
      ...prev,
      turnos: prev.turnos.map(t => t.tipo === tipo ? { ...t, ...dados } : t)
    }));
  };

  const limparDados = () => {
    setEscola(escolaInicial);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    escola,
    atualizarEscola,
    toggleTipoEnsino,
    toggleTurno,
    atualizarTurno,
    limparDados
  };
}
