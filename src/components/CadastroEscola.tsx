import { useEscola } from '../hooks/useEscola';
import { TipoEnsino } from '../types';

const tiposEnsinoInfo: { tipo: TipoEnsino; label: string; descricao: string }[] = [
  { tipo: 'educacao_infantil', label: 'Educação Infantil', descricao: 'Creche e Pré-escola (0-5 anos)' },
  { tipo: 'fundamental_1', label: 'Fundamental I', descricao: '1º ao 5º ano' },
  { tipo: 'fundamental_2', label: 'Fundamental II', descricao: '6º ao 9º ano' },
  { tipo: 'medio', label: 'Ensino Médio', descricao: '1ª a 3ª série' },
  { tipo: 'eja', label: 'EJA', descricao: 'Educação de Jovens e Adultos' },
  { tipo: 'profissional', label: 'Ensino Profissional', descricao: 'Cursos técnicos e profissionalizantes' }
];

const turnosInfo = [
  { tipo: 'manha' as const, label: 'Manhã', icon: '🌅', defaultInicio: '07:00', defaultFim: '12:00' },
  { tipo: 'tarde' as const, label: 'Tarde', icon: '☀️', defaultInicio: '13:00', defaultFim: '18:00' },
  { tipo: 'noite' as const, label: 'Noite', icon: '🌙', defaultInicio: '19:00', defaultFim: '22:30' },
  { tipo: 'integral' as const, label: 'Integral', icon: '📚', defaultInicio: '07:00', defaultFim: '16:00' }
];

const estados = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

export function CadastroEscola() {
  const { escola, atualizarEscola, toggleTipoEnsino, toggleTurno, atualizarTurno } = useEscola();

  const handleEnderecoChange = (campo: string, valor: string) => {
    atualizarEscola({
      endereco: {
        ...escola.endereco,
        [campo]: valor
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Dados Básicos */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
            🏫
          </span>
          Dados da Escola
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nome da Escola *
            </label>
            <input
              type="text"
              value={escola.nome}
              onChange={(e) => atualizarEscola({ nome: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Ex: E.E. Professor João da Silva"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CNPJ
            </label>
            <input
              type="text"
              value={escola.cnpj || ''}
              onChange={(e) => atualizarEscola({ cnpj: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="00.000.000/0000-00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Código INEP
            </label>
            <input
              type="text"
              value={escola.codigoInep || ''}
              onChange={(e) => atualizarEscola({ codigoInep: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="00000000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              E-mail
            </label>
            <input
              type="email"
              value={escola.email || ''}
              onChange={(e) => atualizarEscola({ email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="escola@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Telefone
            </label>
            <input
              type="text"
              value={escola.telefone || ''}
              onChange={(e) => atualizarEscola({ telefone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="(00) 0000-0000"
            />
          </div>
        </div>
      </div>

      {/* Endereço */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
            📍
          </span>
          Endereço
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="md:col-span-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Logradouro
            </label>
            <input
              type="text"
              value={escola.endereco.logradouro}
              onChange={(e) => handleEnderecoChange('logradouro', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Rua, Avenida, etc."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Número
            </label>
            <input
              type="text"
              value={escola.endereco.numero}
              onChange={(e) => handleEnderecoChange('numero', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="123"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Complemento
            </label>
            <input
              type="text"
              value={escola.endereco.complemento || ''}
              onChange={(e) => handleEnderecoChange('complemento', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Bloco, Sala"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bairro
            </label>
            <input
              type="text"
              value={escola.endereco.bairro}
              onChange={(e) => handleEnderecoChange('bairro', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Bairro"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cidade
            </label>
            <input
              type="text"
              value={escola.endereco.cidade}
              onChange={(e) => handleEnderecoChange('cidade', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Cidade"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              UF
            </label>
            <select
              value={escola.endereco.uf}
              onChange={(e) => handleEnderecoChange('uf', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">UF</option>
              {estados.map(uf => (
                <option key={uf} value={uf}>{uf}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CEP
            </label>
            <input
              type="text"
              value={escola.endereco.cep}
              onChange={(e) => handleEnderecoChange('cep', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="00000-000"
            />
          </div>
        </div>
      </div>

      {/* Tipos de Ensino */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            📚
          </span>
          Tipos de Ensino
        </h3>
        <p className="text-gray-500 text-sm mb-4">Selecione os tipos de ensino que a escola oferece:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tiposEnsinoInfo.map((tipo) => {
            const isActive = escola.tiposEnsino.includes(tipo.tipo);
            return (
              <button
                key={tipo.tipo}
                onClick={() => toggleTipoEnsino(tipo.tipo)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    isActive ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                  }`}>
                    {isActive && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className={`font-medium ${isActive ? 'text-indigo-700' : 'text-gray-700'}`}>
                      {tipo.label}
                    </p>
                    <p className="text-xs text-gray-500">{tipo.descricao}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Turnos */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
            ⏰
          </span>
          Turnos de Funcionamento
        </h3>
        <p className="text-gray-500 text-sm mb-4">Selecione os turnos e defina os horários:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {turnosInfo.map((turno) => {
            const turnoAtivo = escola.turnos.find(t => t.tipo === turno.tipo);
            const isActive = !!turnoAtivo;

            return (
              <div
                key={turno.tipo}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isActive
                    ? 'border-yellow-400 bg-yellow-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{turno.icon}</span>
                    <span className={`font-medium ${isActive ? 'text-yellow-700' : 'text-gray-700'}`}>
                      {turno.label}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleTurno(turno.tipo)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      isActive ? 'bg-yellow-500' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        isActive ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {isActive && (
                  <div className="flex gap-4 mt-3 pt-3 border-t border-yellow-200">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Início
                      </label>
                      <input
                        type="time"
                        value={turnoAtivo.horaInicio}
                        onChange={(e) => atualizarTurno(turno.tipo, { horaInicio: e.target.value })}
                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Término
                      </label>
                      <input
                        type="time"
                        value={turnoAtivo.horaFim}
                        onChange={(e) => atualizarTurno(turno.tipo, { horaFim: e.target.value })}
                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Gestão */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
            👔
          </span>
          Equipe Gestora
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Diretor(a)
            </label>
            <input
              type="text"
              value={escola.diretor || ''}
              onChange={(e) => atualizarEscola({ diretor: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Nome do(a) Diretor(a)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vice-Diretor(a)
            </label>
            <input
              type="text"
              value={escola.viceDiretor || ''}
              onChange={(e) => atualizarEscola({ viceDiretor: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Nome do(a) Vice-Diretor(a)"
            />
          </div>
        </div>
      </div>

      {/* Resumo */}
      {(escola.nome || escola.tiposEnsino.length > 0 || escola.turnos.length > 0) && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-md p-6 text-white">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              ✅
            </span>
            Resumo da Configuração
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-sm text-white/70">Escola</p>
              <p className="font-semibold">{escola.nome || 'Não informado'}</p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-sm text-white/70">Tipos de Ensino</p>
              <p className="font-semibold">
                {escola.tiposEnsino.length > 0
                  ? escola.tiposEnsino.map(t => tiposEnsinoInfo.find(i => i.tipo === t)?.label).join(', ')
                  : 'Nenhum selecionado'}
              </p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-sm text-white/70">Turnos Ativos</p>
              <p className="font-semibold">
                {escola.turnos.length > 0
                  ? escola.turnos.map(t => turnosInfo.find(i => i.tipo === t.tipo)?.label).join(', ')
                  : 'Nenhum selecionado'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
