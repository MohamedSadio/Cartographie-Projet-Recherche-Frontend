import React, { useEffect, useState, type JSX } from 'react';
import { StatisticsService } from '../services/statistics.service';
import { Loading, Error } from '../components';
import '../styles/Statistics.css';

interface ChartData {
  labels: string[];
  values: number[];
}

export const Statistics: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Total statistics
  const [totalProjets, setTotalProjets] = useState<number>(0);
  const [tauxMoyenAvancement, setTauxMoyenAvancement] = useState<number>(0);

  // Charts data
  const [projetsParDomaine, setProjetsParDomaine] = useState<ChartData>({
    labels: [],
    values: [],
  });
  const [projetsParStatut, setProjetsParStatut] = useState<ChartData>({
    labels: [],
    values: [],
  });
  const [budgetParDomaine, setBudgetParDomaine] = useState<ChartData>({
    labels: [],
    values: [],
  });
  const [evolutionTemporelle, setEvolutionTemporelle] = useState<ChartData>({
    labels: [],
    values: [],
  });
  const [projetsParParticipant, setProjetsParParticipant] = useState<
    Array<{ participant: string; nombreProjets: number }>
  >([]);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load all statistics in parallel
      const [
        total,
        parDomaine,
        parStatut,
        budget,
        evolution,
        parParticipant,
        taux,
      ] = await Promise.all([
        StatisticsService.getTotalProjets(),
        StatisticsService.getProjetsParDomaine(),
        StatisticsService.getProjetsParStatut(),
        StatisticsService.getBudgetParDomaine(),
        StatisticsService.getEvolutionTemporelle(),
        StatisticsService.getProjetsParParticipant(),
        StatisticsService.getTauxMoyenAvancement(),
      ]);

      setTotalProjets(total ?? 0);
      setTauxMoyenAvancement(typeof taux === 'number' ? taux : 0);

      // Format projects by domain
      const domaineData = parDomaine ?? {};
      setProjetsParDomaine({
        labels: Object.keys(domaineData),
        values: Object.values(domaineData),
      });

      // Format projects by status
      const statutData = parStatut ?? {};
      const statusLabels: { [key: string]: string } = {
        EN_COURS: 'En cours',
        TERMINE: 'Terminé',
        SUSPENDU: 'Suspendu',
      };
      setProjetsParStatut({
        labels: Object.keys(statutData).map((k) => statusLabels[k] || k),
        values: Object.values(statutData),
      });

      // Format budget by domain
      const budgetData = budget ?? {};
      setBudgetParDomaine({
        labels: Object.keys(budgetData),
        values: Object.values(budgetData),
      });

      // Format temporal evolution
      const evolutionData = evolution ?? [];
      setEvolutionTemporelle({
        labels: evolutionData.map((e) => e.mois),
        values: evolutionData.map((e) => e.nombre),
      });

      // Format participants
      setProjetsParParticipant(parParticipant ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? (err as Error).message : 'Erreur lors du chargement des statistiques'
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  const getChartColor = (index: number): string => {
    const colors = [
      '#3498db',
      '#e74c3c',
      '#2ecc71',
      '#f39c12',
      '#9b59b6',
      '#1abc9c',
      '#34495e',
      '#c0392b',
    ];
    return colors[index % colors.length];
  };

  const renderSimpleChart = (
    labels: string[],
    values: number[]
  ): JSX.Element => {
    const maxValue = Math.max(...values, 1);
    const chartHeight = 300;
    const chartWidth = 500;
    const barWidth = chartWidth / (labels.length * 1.5);
    const barSpacing = (chartWidth - barWidth * labels.length) / (labels.length + 1);

    return (
      <svg
        width={chartWidth}
        height={chartHeight}
        className="chart-svg"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
      >
        {/* Y-axis */}
        <line
          x1="40"
          y1="10"
          x2="40"
          y2={chartHeight - 40}
          stroke="#333"
          strokeWidth="2"
        />
        {/* X-axis */}
        <line
          x1="40"
          y1={chartHeight - 40}
          x2={chartWidth - 10}
          y2={chartHeight - 40}
          stroke="#333"
          strokeWidth="2"
        />

        {/* Bars */}
        {values.map((value, index) => {
          const barHeight = (value / maxValue) * (chartHeight - 60);
          const x = 40 + index * (barWidth + barSpacing) + barSpacing;
          const y = chartHeight - 40 - barHeight;

          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={getChartColor(index)}
                opacity="0.8"
              />
              <text
                x={x + barWidth / 2}
                y={chartHeight - 20}
                textAnchor="middle"
                fontSize="12"
                fill="#333"
                dominantBaseline="middle"
              >
                {labels[index]?.substring(0, 10)}
              </text>
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="12"
                fill="#333"
                fontWeight="bold"
              >
                {value}
              </text>
            </g>
          );
        })}

        {/* Y-axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((percent) => {
          const value = Math.round(maxValue * percent);
          const y = chartHeight - 40 - percent * (chartHeight - 60);
          return (
            <g key={`y-${percent}`}>
              <text
                x="30"
                y={y}
                textAnchor="end"
                fontSize="11"
                fill="#666"
                dominantBaseline="middle"
              >
                {value}
              </text>
              <line
                x1="35"
                y1={y}
                x2="40"
                y2={y}
                stroke="#666"
                strokeWidth="1"
              />
            </g>
          );
        })}
      </svg>
    );
  };

  const renderLineChart = (
    labels: string[],
    values: number[]
  ): JSX.Element => {
    const maxValue = Math.max(...values, 1);
    const chartHeight = 300;
    const chartWidth = 500;
    const pointSpacing = chartWidth / Math.max(labels.length - 1, 1);

    const points = values.map((value, index) => ({
      x: 40 + index * pointSpacing,
      y: chartHeight - 40 - (value / maxValue) * (chartHeight - 60),
      value,
    }));

    const pathD = points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
      .join(' ');

    return (
      <svg
        width={chartWidth}
        height={chartHeight}
        className="chart-svg"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
      >
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((percent) => {
          const y = chartHeight - 40 - percent * (chartHeight - 60);
          return (
            <line
              key={`grid-${percent}`}
              x1="40"
              y1={y}
              x2={chartWidth - 10}
              y2={y}
              stroke="#eee"
              strokeWidth="1"
            />
          );
        })}

        {/* Axes */}
        <line
          x1="40"
          y1="10"
          x2="40"
          y2={chartHeight - 40}
          stroke="#333"
          strokeWidth="2"
        />
        <line
          x1="40"
          y1={chartHeight - 40}
          x2={chartWidth - 10}
          y2={chartHeight - 40}
          stroke="#333"
          strokeWidth="2"
        />

        {/* Line */}
        <path d={pathD} stroke="#3498db" strokeWidth="2" fill="none" />

        {/* Points */}
        {points.map((point, index) => (
          <g key={index}>
            <circle
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#3498db"
              stroke="white"
              strokeWidth="2"
            />
            <text
              x={point.x}
              y={chartHeight - 20}
              textAnchor="middle"
              fontSize="12"
              fill="#333"
              dominantBaseline="middle"
            >
              {labels[index]?.substring(0, 10)}
            </text>
            <text
              x={point.x}
              y={point.y - 10}
              textAnchor="middle"
              fontSize="12"
              fill="#333"
              fontWeight="bold"
            >
              {point.value}
            </text>
          </g>
        ))}

        {/* Y-axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((percent) => {
          const value = Math.round(maxValue * percent);
          const y = chartHeight - 40 - percent * (chartHeight - 60);
          return (
            <text
              key={`y-${percent}`}
              x="30"
              y={y}
              textAnchor="end"
              fontSize="11"
              fill="#666"
              dominantBaseline="middle"
            >
              {value}
            </text>
          );
        })}
      </svg>
    );
  };

  const renderPieChart = (labels: string[], values: number[]): JSX.Element => {
    const total = values.reduce((sum, v) => sum + v, 0);
    const centerX = 150;
    const centerY = 150;
    const radius = 100;

    let currentAngle = -Math.PI / 2;
    const slices = values.map((value, index) => {
      const sliceAngle = (value / total) * 2 * Math.PI;
      const startAngle = currentAngle;
      const endAngle = currentAngle + sliceAngle;

      const x1 = centerX + radius * Math.cos(startAngle);
      const y1 = centerY + radius * Math.sin(startAngle);
      const x2 = centerX + radius * Math.cos(endAngle);
      const y2 = centerY + radius * Math.sin(endAngle);

      const largeArc = sliceAngle > Math.PI ? 1 : 0;

      const pathD = `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

      currentAngle = endAngle;

      return { pathD, index };
    });

    return (
      <div className="pie-chart-container">
        <svg width="300" height="300" className="chart-svg pie-chart">
          {slices.map((slice) => (
            <path
              key={slice.index}
              d={slice.pathD}
              fill={getChartColor(slice.index)}
              stroke="white"
              strokeWidth="2"
            />
          ))}
        </svg>
        <div className="pie-legend">
          {labels.map((label, index) => (
            <div key={index} className="legend-item">
              <span
                className="legend-color"
                style={{ backgroundColor: getChartColor(index) }}
              />
              <span className="legend-label">
                {label}: {values[index]} ({Math.round((values[index] / total) * 100)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="statistics-container">
      <h1>📊 Statistiques Globales</h1>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <h3>Nombre Total de Projets</h3>
          <p className="kpi-value">{totalProjets}</p>
        </div>

        <div className="kpi-card">
          <h3>Taux Moyen d'Avancement</h3>
          <p className="kpi-value">
            {typeof tauxMoyenAvancement === 'number' ? tauxMoyenAvancement.toFixed(1) : '0'}%
          </p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${Math.min(typeof tauxMoyenAvancement === 'number' ? tauxMoyenAvancement : 0, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Projects by Domain */}
        <div className="chart-card">
          <h2>Projets par Domaine</h2>
          {projetsParDomaine.labels.length > 0 ? (
            renderSimpleChart(projetsParDomaine.labels, projetsParDomaine.values)
          ) : (
            <p className="no-data">Pas de données disponibles</p>
          )}
        </div>

        {/* Projects by Status */}
        <div className="chart-card">
          <h2>Projets par Statut</h2>
          {projetsParStatut.labels.length > 0 ? (
            renderPieChart(projetsParStatut.labels, projetsParStatut.values)
          ) : (
            <p className="no-data">Pas de données disponibles</p>
          )}
        </div>

        {/* Temporal Evolution */}
        <div className="chart-card full-width">
          <h2>Évolution Temporelle des Projets</h2>
          {evolutionTemporelle.labels.length > 0 ? (
            renderLineChart(evolutionTemporelle.labels, evolutionTemporelle.values)
          ) : (
            <p className="no-data">Pas de données disponibles</p>
          )}
        </div>

        {/* Budget by Domain */}
        <div className="chart-card full-width">
          <h2>Budget par Domaine (en €)</h2>
          {budgetParDomaine.labels.length > 0 ? (
            renderSimpleChart(budgetParDomaine.labels, budgetParDomaine.values)
          ) : (
            <p className="no-data">Pas de données disponibles</p>
          )}
        </div>
      </div>

      {/* Participants Table */}
      {projetsParParticipant.length > 0 && (
        <div className="table-card">
          <h2>Projets par Participant</h2>
          <table className="participants-table">
            <thead>
              <tr>
                <th>Participant</th>
                <th>Nombre de Projets</th>
              </tr>
            </thead>
            <tbody>
              {projetsParParticipant
                .sort((a, b) => b.nombreProjets - a.nombreProjets)
                .slice(0, 10)
                .map((item, index) => (
                  <tr key={index}>
                    <td>{item.participant}</td>
                    <td className="project-count">{item.nombreProjets}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          {projetsParParticipant.length > 10 && (
            <p className="table-footer">
              +{projetsParParticipant.length - 10} autres participants
            </p>
          )}
        </div>
      )}
    </div>
  );
};
