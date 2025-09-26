import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { 
  BarChart3, 
  ClipboardList, 
  Crown, 
  Trophy, 
  Target, 
  AlertTriangle,
  Building2,
  FileText,
  Users,
  Star,
  X,
  Scroll,
  DoorOpen,
  CheckCircle,
  RefreshCw,
  Clock,
  User,
  TrendingUp,
  TrendingDown,
  Shield,
  Calendar,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  UserCheck,
  Settings,
  Award,
  Calendar as CalendarIcon,
  MapPin,
  Camera,
  UserX,
  ShieldCheck,
  Folder,
  Badge,
  Shirt,
  Clock12,
  Church,
  UserPlus,
  Heart,
  XCircle,
  Volume2,
  DoorClosed,
  Zap,
  Car
} from "lucide-react";

interface DirectorDashboardProps {
  user: any;
  onLogout: () => void;
}

export function DirectorDashboard({ user, onLogout }: DirectorDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");


  // Buscar dados do clube do usuário
  const userClub = useQuery(api.clubs.getClubById, { clubId: user.clubId });
  const scoringCriteria = useQuery(api.scoring.getScoringCriteria, {});
  // Removendo query problemática que não existe
  // const evaluatedCriteria = useQuery(
  //   api.evaluation.getEvaluatedCriteria,
  //   user.clubId ? { clubId: user.clubId } : "skip"
  // );
  const evaluatedCriteria = null;
  const activityLogs = useQuery(
    api.clubs.getClubActivityLogs,
    user.clubId ? { clubId: user.clubId } : "skip"
  );
  


  // Função para calcular pontuação total baseada na estrutura de pontuações (IGUAL AO ADMINDASHBOARD E STAFFDASHBOARD)
  const calculateTotalScore = (scores: any) => {
    if (!scores) return 0;

    let totalScore = 0;

    // Somar pontuações de cada categoria
    if (scores.prerequisites) {
      Object.values(scores.prerequisites).forEach((value: any) => {
        totalScore += Math.abs(value || 0);
      });
    }

    if (scores.participation) {
      Object.values(scores.participation).forEach((value: any) => {
        totalScore += Math.abs(value || 0);
      });
    }

    if (scores.general) {
      Object.values(scores.general).forEach((value: any) => {
        totalScore += Math.abs(value || 0);
      });
    }

    if (scores.events) {
      Object.entries(scores.events).forEach(([key, value]: [string, any]) => {
        if (key === 'carousel') {
          Object.values(value).forEach((carouselValue: any) => {
            totalScore += Math.abs(carouselValue || 0);
          });
        } else {
          totalScore += Math.abs(value || 0);
        }
      });
    }

    if (scores.bonus) {
      Object.values(scores.bonus).forEach((value: any) => {
        totalScore += Math.abs(value || 0);
      });
    }

    // Deméritos são subtraídos (valores positivos representam penalidades)
    if (scores.demerits) {
      Object.values(scores.demerits).forEach((value: any) => {
        totalScore -= (value || 0);
      });
    }

    return Math.max(0, totalScore);
  };

  // Função para obter classificação baseada na pontuação
  const getClassification = (totalScore: number): string => {
    if (totalScore >= 2300) return "HEROI";
    if (totalScore >= 1100) return "FIEL_ESCUDEIRO";
    return "APRENDIZ";
  };



  const isCriteriaEvaluated = (category: string, key: string, subKey?: string): boolean => {
    // Simplificado - DirectorDashboard é somente leitura
    return false;
  };

  const tabs = [
    { id: "overview", name: "Visão Geral", icon: <BarChart3 size={20} /> },
    { id: "scoring", name: "Pontuação", icon: <ClipboardList size={20} /> },
    { id: "history", name: "Histórico", icon: <ClipboardList size={20} /> },
  ];

  const renderOverview = () => {
    if (!userClub) {
      return (
        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
          <div className="text-gray-400 mb-4">
            <Building2 size={64} />
          </div>
          <p className="text-gray-600">Clube não encontrado ou não associado ao usuário.</p>
        </div>
      );
    }

    const currentScores = userClub.scores;
    const totalScore = calculateTotalScore(currentScores);
    const classification = getClassification(totalScore);

    return (
      <div className="space-y-6">
        {/* Informações do Clube */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{userClub.name}</h2>
              <p className="text-gray-600">Região: {userClub.region}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">
                {totalScore.toLocaleString()} pts
              </div>
              <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium mt-3 ${
                classification === "HEROI" 
                  ? "bg-purple-100 text-purple-800"
                  : classification === "FIEL_ESCUDEIRO"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-green-100 text-green-800"
              }`}>
                {classification === "HEROI" ? (
                  <span className="flex items-center gap-1">
                    <Crown size={16} />
                    HERÓI
                  </span>
                ) : classification === "FIEL_ESCUDEIRO" ? (
                  <span className="flex items-center gap-1">
                    <Trophy size={16} />
                    FIEL ESCUDEIRO
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Target size={16} />
                    APRENDIZ
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Resumo das Pontuações */}
          {currentScores && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {currentScores.prerequisites.photos + currentScores.prerequisites.directorPresence}
                </div>
                <div className="text-sm text-gray-600 mt-1">Pré-requisitos</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {currentScores.participation.opening + currentScores.participation.saturdayMorning + 
                   currentScores.participation.saturdayNight + currentScores.participation.saturdayMeeting + 
                   currentScores.participation.sundayMeeting}
                </div>
                <div className="text-sm text-gray-600 mt-1">Participação</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {currentScores.general.firstAidKit + currentScores.general.secretaryFolder + 
                   currentScores.general.doorIdentification + currentScores.general.badges + 
                   currentScores.general.uniform}
                </div>
                <div className="text-sm text-gray-600 mt-1">Gerais</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {currentScores.events.twelveHour + currentScores.events.carousel.abel + 
                   currentScores.events.carousel.jacob + currentScores.events.carousel.samson + 
                   currentScores.events.carousel.rahab + currentScores.events.carousel.gideon + 
                   currentScores.events.carousel.barak}
                </div>
                <div className="text-sm text-gray-600 mt-1">Eventos</div>
              </div>
              <div className="text-center p-4 bg-indigo-50 rounded-lg">
                <div className="text-2xl font-bold text-indigo-600">
                  {currentScores.bonus.pastorVisit + currentScores.bonus.adultVolunteer + 
                   currentScores.bonus.healthProfessional}
                </div>
                <div className="text-sm text-gray-600 mt-1">Bônus</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {currentScores.demerits.driverIssues + currentScores.demerits.lackReverence + 
                   currentScores.demerits.noBadge + currentScores.demerits.unaccompaniedChild + 
                   currentScores.demerits.unauthorizedVisits + currentScores.demerits.vandalism + 
                   currentScores.demerits.silenceViolation + currentScores.demerits.disrespect}
                </div>
                <div className="text-sm text-gray-600 mt-1">Deméritos</div>
              </div>
            </div>
          )}
        </div>

        {/* Status do Clube */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Status do Clube</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className={`w-4 h-4 rounded-full ${userClub.isActive ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-gray-700">
                {userClub.isActive ? 'Clube Ativo' : 'Clube Inativo'}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <span className="text-gray-700">
                Membros: {userClub.membersCount || 'Não informado'}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 rounded-full bg-purple-500"></div>
              <span className="text-gray-700">
                Sistema Aditivo: Pontos somados conforme critérios atendidos
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderScoring = () => {
    if (!userClub || !scoringCriteria) {
      return <div>Carregando...</div>;
    }

    const currentScores = userClub.scores || {
      prerequisites: { photos: 300, directorPresence: 50 },
      participation: { opening: 100, saturdayMorning: 100, saturdayNight: 100, saturdayMeeting: 50, sundayMeeting: 50 },
      general: { firstAidKit: 300, secretaryFolder: 500, doorIdentification: 200, badges: 200, uniform: 100 },
      events: { 
        twelveHour: 100, 
        carousel: { abel: 100, jacob: 100, samson: 100, rahab: 100, gideon: 100, barak: 100 }
      },
      bonus: { pastorVisit: 100, adultVolunteer: 100, healthProfessional: 100 },
      demerits: { 
        driverIssues: 0, lackReverence: 0, noBadge: 0, unaccompaniedChild: 0, 
        unauthorizedVisits: 0, vandalism: 0, silenceViolation: 0, disrespect: 0 
      }
    };

    const renderScoringSection = (title: any, category: string, data: any, scores: any, isDemerits = false) => (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          {title}
          {isDemerits && <AlertTriangle size={16} className="ml-2 text-red-500" />}
        </h3>
        <div className="space-y-4">
          {Object.entries(data).map(([key, item]: [string, any]) => {
            if (key === 'carousel') {
              return (
                <div key={key} className="border-l-4 border-blue-200 pl-4">
                  <h4 className="font-medium mb-2">Carrossel de Atividades</h4>
                  <div className="space-y-3">
                    {Object.entries(item).map(([carouselKey, carouselItem]: [string, any]) => (
                      <div key={carouselKey} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="text-sm font-medium">{carouselItem.description}</div>
                          <div className="text-xs text-gray-500">
                            Máximo: {carouselItem.max} pts
                            {carouselItem.partial !== undefined && ` | Parcial: ${carouselItem.partial} pts`}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="px-3 py-1 bg-gray-100 border rounded text-center font-medium">
                            {scores.carousel[carouselKey]} pts
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            const currentValue = scores[key];
            return (
              <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="text-sm font-medium">{item.description}</div>
                  <div className="text-xs text-gray-500">
                    {isDemerits ? (
                      `Penalidade: ${item.penalty} pts`
                    ) : (
                      `Máximo: ${item.max} pts${item.partial !== undefined ? ` | Parcial: ${item.partial} pts` : ''}`
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {isDemerits ? (
                    <div className="w-20 px-2 py-1 bg-gray-100 border rounded text-center font-medium">
                      {currentValue} pts
                    </div>
                  ) : (
                    <div className="px-3 py-1 bg-gray-100 border rounded text-center font-medium">
                      {currentValue} pts
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Pontuação do Clube</h2>
        </div>



        {/* Pontuação Atual */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Pontuação Atual</h3>
              <p className="text-blue-100">
                Inscritos: {userClub?.membersCount || 0} Membros
              </p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">
                {calculateTotalScore(currentScores).toLocaleString()} pts
              </div>
              <div className="text-lg flex items-center gap-3 mt-2">
                {getClassification(calculateTotalScore(currentScores)) === "HEROI" ? (
                  <>
                    <Crown size={20} className="text-yellow-500" />
                    HERÓI
                  </>
                ) : getClassification(calculateTotalScore(currentScores)) === "FIEL_ESCUDEIRO" ? (
                  <>
                    <Trophy size={20} className="text-blue-500" />
                    FIEL ESCUDEIRO
                  </>
                ) : (
                  <>
                    <Target size={20} className="text-green-500" />
                    APRENDIZ
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Aviso sobre presença */}
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <div className="flex items-center">
            <Users size={16} className="text-blue-600 mr-2" />
            <div className="text-blue-800">
              <p className="font-medium">Controle de Presença</p>
              <p className="text-sm">
                Alguns critérios exigem 100% de presença dos membros inscritos ({userClub?.membersCount || 0} membros). Verifique se todos estão presentes antes de avaliar.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderScoringSection(
            <span className="flex items-center gap-2">
              <ClipboardList size={20} />
              Pré-requisitos
            </span>, 
            "prerequisites", scoringCriteria.prerequisites, currentScores.prerequisites
          )}
          {renderScoringSection(
            <span className="flex items-center gap-2">
              <Users size={20} />
              Participação
            </span>, 
            "participation", scoringCriteria.participation, currentScores.participation
          )}
          {renderScoringSection(
            <span className="flex items-center gap-2">
              <Target size={20} />
              Critérios Gerais
            </span>, 
            "general", scoringCriteria.general, currentScores.general
          )}
          {renderScoringSection(
            <span className="flex items-center gap-2">
              <Star size={20} />
              Eventos
            </span>, 
            "events", scoringCriteria.events, currentScores.events
          )}
          {renderScoringSection(
            <span className="flex items-center gap-2">
              <Trophy size={20} />
              Bônus
            </span>, 
            "bonus", scoringCriteria.bonus, currentScores.bonus
          )}
          {renderScoringSection(
            <span className="flex items-center gap-2">
              <X size={20} />
              Deméritos
            </span>, 
            "demerits", scoringCriteria.demerits, currentScores.demerits, true
          )}
        </div>
      </div>
    );
  };

  const renderHistory = () => {
    // Função para atualizar dados
    const handleRefresh = () => {
      window.location.reload();
    };

    // Função para formatar data e hora
    const formatDateTime = (timestamp: number) => {
      return new Date(timestamp).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    };

    // Função para obter o texto descritivo da categoria
    const getCategoryDescription = (log: any) => {
      if (!log.scoreChange) return log.details || 'Alteração no sistema';
      
      const { category, subcategory } = log.scoreChange;
      
      // Mapear categorias para descrições em português
      const categoryMap: any = {
        'prerequisites': 'Pré-requisitos',
        'participation': 'Participação',
        'general': 'Gerais',
        'events': 'Eventos',
        'bonus': 'Bônus',
        'demerits': 'Deméritos'
      };

      // Mapear subcategorias para descrições específicas
      const subcategoryMap: any = {
        // Participação
        'opening': 'Clube 100% presente na abertura',
        'saturdayMorning': 'Clube 100% presente no sábado manhã',
        'saturdayNight': 'Clube 100% presente no sábado noite',
        'saturdayMeeting': 'Reunião do clube no sábado',
        'sundayMeeting': 'Reunião do clube no domingo',
        
        // Deméritos
        'unaccompaniedChild': 'Aventureiro desacompanhado (por aventureiro)',
        'driverIssues': 'Problemas com motorista',
        'lackReverence': 'Falta de reverência',
        'noBadge': 'Sem distintivo',
        'unauthorizedVisits': 'Visitas não autorizadas',
        'vandalism': 'Vandalismo',
        'silenceViolation': 'Violação do silêncio',
        'disrespect': 'Desrespeito',
        
        // Outros
        'photos': 'Fotos do clube',
        'directorPresence': 'Presença do diretor',
        'firstAidKit': 'Kit de primeiros socorros',
        'secretaryFolder': 'Pasta do secretário',
        'doorIdentification': 'Identificação da porta',
        'badges': 'Distintivos',
        'uniform': 'Uniforme',
        'twelveHour': 'Evento 12 horas',
        'pastorVisit': 'Visita do pastor',
        'adultVolunteer': 'Voluntário adulto',
        'healthProfessional': 'Profissional de saúde'
      };

      const categoryText = categoryMap[category] || category;
      const subcategoryText = subcategoryMap[subcategory] || subcategory;
      
      return `${categoryText} → ${subcategoryText}`;
    };

    // Função para obter ícone específico da subcategoria
    const getSpecificIcon = (log: any) => {
      if (!log.scoreChange) return <FileText size={16} className="text-gray-600" />;
      
      const { category, subcategory } = log.scoreChange;
      
      // Ícones específicos para cada subcategoria
      const specificIconMap: any = {
        // Pré-requisitos
        'photos': <Camera size={16} className="text-blue-600" />,
        'directorPresence': <UserCheck size={16} className="text-green-600" />,
        
        // Participação
        'opening': <Users size={16} className="text-blue-600" />,
        'saturdayMorning': <Users size={16} className="text-blue-600" />,
        'saturdayNight': <Users size={16} className="text-blue-600" />,
        'saturdayMeeting': <CalendarIcon size={16} className="text-purple-600" />,
        'sundayMeeting': <CalendarIcon size={16} className="text-purple-600" />,
        
        // Gerais
        'firstAidKit': <Heart size={16} className="text-red-500" />,
        'secretaryFolder': <Folder size={16} className="text-orange-600" />,
        'doorIdentification': <DoorClosed size={16} className="text-gray-600" />,
        'badges': <Badge size={16} className="text-yellow-600" />,
        'uniform': <Shirt size={16} className="text-blue-600" />,
        
        // Eventos
        'twelveHour': <Clock12 size={16} className="text-orange-600" />,
        'abel': <Target size={16} className="text-green-600" />,
        'jacob': <Target size={16} className="text-blue-600" />,
        'samson': <Target size={16} className="text-purple-600" />,
        'rahab': <Target size={16} className="text-pink-600" />,
        'gideon': <Target size={16} className="text-yellow-600" />,
        'barak': <Target size={16} className="text-red-600" />,
        
        // Bônus
        'pastorVisit': <Church size={16} className="text-purple-600" />,
        'adultVolunteer': <UserPlus size={16} className="text-green-600" />,
        'healthProfessional': <Heart size={16} className="text-red-500" />,
        
        // Deméritos
        'driverIssues': <Car size={16} className="text-red-600" />,
        'lackReverence': <XCircle size={16} className="text-red-600" />,
        'noBadge': <Badge size={16} className="text-red-600" />,
        'unaccompaniedChild': <UserX size={16} className="text-red-600" />,
        'unauthorizedVisits': <DoorClosed size={16} className="text-red-600" />,
        'vandalism': <Zap size={16} className="text-red-600" />,
        'silenceViolation': <Volume2 size={16} className="text-red-600" />,
        'disrespect': <XCircle size={16} className="text-red-600" />
      };
      
      // Se existe ícone específico, usar ele, senão usar ícone da categoria
      if (specificIconMap[subcategory]) {
        return specificIconMap[subcategory];
      }
      
      // Fallback para ícones de categoria
      const categoryIconMap: any = {
        'prerequisites': <CheckCircle size={16} className="text-green-600" />,
        'participation': <Users size={16} className="text-blue-600" />,
        'general': <Settings size={16} className="text-purple-600" />,
        'events': <Target size={16} className="text-orange-600" />,
        'bonus': <Star size={16} className="text-yellow-600" />,
        'demerits': <AlertTriangle size={16} className="text-red-600" />
      };
      
      return categoryIconMap[category] || <FileText size={16} className="text-gray-600" />;
    };

    // Função para determinar se é demérito
    const isDemerit = (log: any) => {
      return log.scoreChange && log.scoreChange.category === 'demerits';
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ClipboardList size={24} className="text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Histórico de Alterações</h2>
          </div>
          <button
            onClick={handleRefresh}
            className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <RefreshCw size={16} />
            <span>Atualizar</span>
          </button>
        </div>

        {/* Estatísticas do histórico */}
        {activityLogs && activityLogs.length > 0 && (
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>Total de registros: {activityLogs.length}</span>
              <span>Última atualização: {formatDateTime(activityLogs[0]?.timestamp || Date.now()).split(',')[1]}</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {!activityLogs ? (
            <div className="p-8 text-center">
              <div className="text-gray-400 mb-4">
                <Clock size={48} className="mx-auto" />
              </div>
              <p className="text-gray-600">Carregando histórico...</p>
            </div>
          ) : activityLogs.length === 0 ? (
            <div className="p-8 text-center">
              <div className="text-gray-400 mb-4">
                <Scroll size={48} className="mx-auto" />
              </div>
              <p className="text-gray-600">Nenhuma alteração registrada ainda.</p>
            </div>
          ) : (
            <div className="space-y-1">
              {activityLogs.map((log: any) => {
                const isDemeritsLog = isDemerit(log);
                const hasScoreChange = log.scoreChange;
                const scoreDifference = hasScoreChange ? log.scoreChange.difference : 0;
                
                // Determinar cor do traço baseado no tipo de alteração
                let borderColor = 'border-blue-200'; // Padrão
                
                if (isDemeritsLog) {
                  borderColor = 'border-red-500'; // Vermelho para deméritos
                } else if (hasScoreChange && scoreDifference > 0) {
                  borderColor = 'border-green-500'; // Verde para ganho de pontos
                } else if (hasScoreChange && scoreDifference < 0) {
                  borderColor = 'border-red-500'; // Vermelho para perda de pontos
                }
                
                return (
                  <div key={log._id} className={`border-l-4 ${borderColor} pl-4 py-4 hover:bg-gray-50 transition-colors`}>
                    {/* Data e hora */}
                    <div className="flex items-center space-x-2 text-sm text-blue-600 mb-2">
                      <Calendar size={16} />
                      <span className="font-medium">{formatDateTime(log.timestamp)}</span>
                    </div>
                    
                    {/* Badge do clube e nome do avaliador */}
                    <div className="flex items-center space-x-6 mb-3">
                      <div className="flex items-center space-x-1 bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">
                        <Building2 size={12} />
                        <span>{userClub?.name || 'MEU CLUBE'}</span>
                      </div>
                      {userClub?.region && (
                        <div className="flex items-center space-x-1 bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                          <MapPin size={12} />
                          <span>{userClub.region}</span>
                        </div>
                      )}
                      
                      {/* Nome do usuário que fez a alteração - mais à esquerda */}
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-green-600 font-medium">{log.userName}</span>
                      </div>
                    </div>

                    {/* Descrição da alteração com ícone específico */}
                    <div className="flex items-center space-x-2 mb-3">
                      {getSpecificIcon(log)}
                      <span className={`text-sm font-medium ${isDemeritsLog ? 'text-red-700' : 'text-gray-700'}`}>
                        {getCategoryDescription(log)}
                      </span>
                    </div>

                    {/* Mudança de pontuação */}
                    {log.scoreChange && (
                      <div className="flex items-center space-x-2">
                        <ArrowRight size={16} className="text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {log.scoreChange.oldValue} pts → {log.scoreChange.newValue} pts
                        </span>
                        <div className="flex items-center space-x-1">
                          {log.scoreChange.difference > 0 ? (
                            <ArrowUp size={14} className="text-green-600" />
                          ) : (
                            <ArrowDown size={14} className="text-red-600" />
                          )}
                          <span className={`text-sm font-medium ${
                            log.scoreChange.difference > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {log.scoreChange.difference > 0 ? '+' : ''}{log.scoreChange.difference} pts
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case "overview": return renderOverview();
      case "scoring": return renderScoring();
      case "history": return renderHistory();
      default: return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="text-blue-500">
                <Building2 size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Painel do {user.role === 'director' ? 'Diretor' : 'Secretário'}
                </h1>
                <p className="text-sm text-gray-600">Bem-vindo, {user.name}</p>
                {userClub && (
                  <p className="text-xs text-gray-500">Clube: {userClub.name}</p>
                )}
              </div>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
            >
              <DoorOpen size={16} />
              Sair
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-500 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span className="font-medium">{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
