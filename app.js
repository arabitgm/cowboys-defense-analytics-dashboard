// Dallas Cowboys Defensive Rankings Data with Enhanced Details and Scheme Information
const cowboysData = {
  '2020': {
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
    total_defense_rank: [20, 20, 20, 21, 21, 22, 22, 22, 23, 21, 21, 26, 22, 25, 25, 25],
    season_note: 'Struggling defensive season',
    final_rank: 23,
    color: '#D2691E',
    defensive_coordinator: 'Mike Nolan',
    coordinator_background: 'Former 49ers HC, attempted complex new system',
    season_performance: 'Disaster - allowed franchise-record 473 points, 31st in rush defense',
    defensive_scheme: {
      base_formation: 'Mixed 4-3/3-4 multiple front',
      philosophy: 'Complex, swarming mentality with multiple looks',
      coverage_style: 'Overly complex system blending multiple philosophies',
      key_features: 'Double A-gap blitzes, three-man line concepts, excessive complexity',
      comparison: 'Failed attempt to be more complex than Rod Marinelli\'s simple system',
      success_level: 'failed',
      man_coverage_pct: 28.5,
      zone_coverage_pct: 71.5,
      blitz_rate: 22.8
    },
    highest_rated_player: {
      name: 'DeMarcus Lawrence',
      position: 'EDGE/DE',
      pff_grade: 78.5,
      note: 'Steady veteran presence despite team struggles, reliable run stopper'
    },
    lowest_rated_player: {
      name: 'Aldon Smith',
      position: 'EDGE/DE',
      pff_grade: 38.9,
      note: 'Comeback attempt failed, poor discipline and technique issues'
    },
    key_context: 'Worst defensive season in franchise history, led to Nolan\'s firing'
  },
  '2021': {
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
    total_defense_rank: [18, 17, 16, 15, 14, 9, 11, 10, 14, 11, 8, 6, 7, 8, 7, 5, 5],
    season_note: 'Great pass defense, poor run defense',
    final_rank: 7,
    color: '#8B5FBF',
    defensive_coordinator: 'Dan Quinn',
    coordinator_background: 'First year replacing Mike Nolan, implementing new system',
    season_performance: 'Excellent turnaround - 7th in total defense, led NFL with 34 takeaways',
    defensive_scheme: {
      base_formation: '4-3 base with added 3-4 elements',
      philosophy: 'Chaotic simplicity - simple coverages with complex disguises',
      coverage_style: 'Man coverage heavy, single-high safety looks (Cover-1, Cover-3, Cover-2)',
      key_features: 'Pre-snap disguises, aggressive takeaway mentality, Legion of Boom influence',
      comparison: 'Complete overhaul from Nolan system, immediate impact',
      success_level: 'successful',
      man_coverage_pct: 31.2,
      zone_coverage_pct: 68.8,
      blitz_rate: 28.4
    },
    highest_rated_player: {
      name: 'Trevon Diggs',
      position: 'CB',
      pff_grade: 89.7,
      note: 'NFL-leading 11 interceptions, All-Pro season, elite ball skills'
    },
    lowest_rated_player: {
      name: 'Jaylon Smith',
      position: 'LB',
      pff_grade: 41.8,
      note: 'Poor coverage skills, missed tackles, eventually released mid-season'
    },
    key_context: 'Massive turnaround from 2020, Quinn wins Assistant Coach of the Year'
  },
  '2022': {
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
    total_defense_rank: [15, 14, 13, 12, 12, 11, 11, 14, 11, 9, 13, 10, 13, 10, 12, 12, 11],
    season_note: 'Above average defensive performance',
    final_rank: 11,
    color: '#1E90FF',
    defensive_coordinator: 'Dan Quinn',
    coordinator_background: 'Second year implementing his system',
    season_performance: 'Above average - 11th in total defense, solid all-around unit',
    defensive_scheme: {
      base_formation: '4-3 with hybrid elements',
      philosophy: 'Building on 2021 success, more balanced approach',
      coverage_style: 'Man coverage emphasis with Cover-1/Cover-3 base',
      key_features: 'System maturation, improved coverage disguises',
      comparison: 'Refined version of 2021 scheme, better balance',
      success_level: 'successful',
      man_coverage_pct: 29.7,
      zone_coverage_pct: 70.3,
      blitz_rate: 26.1
    },
    highest_rated_player: {
      name: 'Trevon Diggs',
      position: 'CB',
      pff_grade: 85.4,
      note: 'Still elite despite fewer INTs than 2021, improved overall coverage'
    },
    lowest_rated_player: {
      name: 'Donovan Wilson',
      position: 'S',
      pff_grade: 52.1,
      note: 'Inconsistent tackling, struggled with assignment discipline'
    },
    key_context: 'Building on 2021 success, more balanced defensive approach'
  },
  '2023': {
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
    total_defense_rank: [12, 11, 10, 9, 8, 8, 8, 7, 6, 7, 9, 8, 7, 6, 7, 8, 8],
    season_note: 'Strong defensive year, top 10 performance',
    final_rank: 7,
    color: '#32CD32',
    defensive_coordinator: 'Dan Quinn',
    coordinator_background: 'Former Falcons HC, Seahawks DC during Legion of Boom era',
    season_performance: 'Excellent - 7th in total defense, 5th in scoring defense (18.5 PPG)',
    defensive_scheme: {
      base_formation: '4-3 with hybrid sub packages',
      philosophy: 'Chaotic simplicity - simple coverages with pre-snap disguises',
      coverage_style: 'Aggressive man-heavy (33.8% man - 3rd highest in NFL)',
      key_features: 'Single-high safety, high blitz rate (30.2%), takeaway focus',
      comparison: 'Peak evolution of Quinn system, optimal player-scheme fit',
      success_level: 'successful',
      man_coverage_pct: 33.8,
      zone_coverage_pct: 66.2,
      blitz_rate: 30.2
    },
    highest_rated_player: {
      name: 'Micah Parsons',
      position: 'EDGE/LB',
      pff_grade: 92.8,
      note: 'Dominant season, All-Pro selection, led NFL in multiple pass rush metrics'
    },
    lowest_rated_player: {
      name: 'Leighton Vander Esch',
      position: 'LB',
      pff_grade: 58.3,
      note: 'Injury-plagued season, limited mobility in coverage'
    },
    key_context: 'Peak performance under Quinn\'s system, strong takeaway production'
  },
  '2024': {
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
    total_defense_rank: [18, 19, 20, 21, 22, 23, 22, 23, 23, 24, 24, 25, 30, 30, 30, 31, 31],
    season_note: 'Major regression from 2023',
    final_rank: 25,
    color: '#FF6347',
    defensive_coordinator: 'Mike Zimmer',
    coordinator_background: 'Former Vikings HC (2014-2021), defensive specialist',
    season_performance: 'Major disappointment - finished 28th in total yards, 24th in points allowed',
    defensive_scheme: {
      base_formation: '4-3 Base',
      philosophy: 'Gap control, disciplined approach',
      coverage_style: 'Balanced (26% man, 70% zone)',
      key_features: 'Bigger linebackers, traditional scheme, less aggressive than Quinn',
      comparison: 'More conservative approach, emphasis on assignment discipline',
      success_level: 'average',
      man_coverage_pct: 26.0,
      zone_coverage_pct: 70.0,
      blitz_rate: 21.5
    },
    highest_rated_player: {
      name: 'Micah Parsons',
      position: 'EDGE/LB',
      pff_grade: 90.5,
      note: 'All-Pro level despite team struggles, led team in pressures before trade'
    },
    lowest_rated_player: {
      name: 'Anthony Brown',
      position: 'CB',
      pff_grade: 45.2,
      note: 'Frequent target in coverage, struggled with consistency'
    },
    key_context: 'Regression year despite talent, led to coordinator change'
  },
  '2025': {
    weeks: [1, 2, 3, 4, 5, 6],
    total_defense_rank: [28, 30, 31, 32, 32, 32],
    season_note: 'Worst defensive performance, on pace for NFL records',
    final_rank: 32,
    current_season: true,
    color: '#DC143C',
    defensive_coordinator: 'Matt Eberflus',
    coordinator_background: 'Former Bears HC (2022-2024), previously Colts DC (2018-2021)',
    season_performance: 'Historic worst - 32nd in total defense, allowing 411.7 yards/game',
    defensive_scheme: {
      base_formation: '4-3 Under attacking front',
      philosophy: 'HITS Principle (Hustle, Intensity, Takeaways, Smart)',
      coverage_style: 'Zone-heavy (87.2% zone - highest in NFL, 7.9% man - lowest in NFL)',
      key_features: 'Tampa 2 influence, two deep safeties, simplified one-word play calls',
      comparison: 'Similar to old Rod Marinelli system, complete philosophical change from Quinn',
      success_level: 'failed',
      man_coverage_pct: 7.9,
      zone_coverage_pct: 87.2,
      blitz_rate: 18.3
    },
    highest_rated_player: {
      name: 'Donovan Ezeiruaku',
      position: 'EDGE/DE',
      pff_grade: 92.1,
      note: 'Rookie, only defender to grade above 65 in recent games'
    },
    lowest_rated_player: {
      name: 'Osa Odighizuwa',
      position: 'DT',
      pff_grade: 33.5,
      note: 'Struggling in run defense, significant regression from previous seasons'
    },
    key_context: 'Defense on pace to set NFL records for futility under new coordinator'
  }
};

let chart;
let activeSeasons = new Set(['2020', '2021', '2022', '2023', '2024', '2025']);

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeChart();
  setupSeasonControls();
  setupSummaryCardClicks();
  setupDetailPanels();
  initializeSchemeCharts();
  setupTooltips();
});

// This function is now defined above with enhanced functionality

function generateDatasets() {
  const datasets = [];
  
  Object.keys(cowboysData).forEach(season => {
    if (activeSeasons.has(season)) {
      const data = cowboysData[season];
      const points = data.weeks.map((week, index) => ({
        x: week,
        y: data.total_defense_rank[index]
      }));
      
      datasets.push({
        label: season,
        season: season,
        data: points,
        borderColor: data.color,
        backgroundColor: data.color + '20',
        borderWidth: season === '2025' ? 4 : 2,
        pointBackgroundColor: data.color,
        pointBorderColor: '#041E42',
        pointBorderWidth: 2,
        fill: false,
        tension: 0.2
      });
    }
  });
  
  return datasets;
}

function setupSeasonControls() {
  const seasonButtons = document.querySelectorAll('.season-btn');
  
  seasonButtons.forEach(button => {
    button.addEventListener('click', function() {
      const season = this.dataset.season;
      
      if (activeSeasons.has(season)) {
        activeSeasons.delete(season);
        this.classList.remove('active');
      } else {
        activeSeasons.add(season);
        this.classList.add('active');
      }
      
      updateChart();
    });
  });
}

function setupSummaryCardClicks() {
  const summaryCards = document.querySelectorAll('.summary-card');
  
  summaryCards.forEach(card => {
    card.addEventListener('click', function() {
      const season = this.classList[1].split('-')[1]; // Extract season from class name
      
      // Toggle season visibility
      if (activeSeasons.has(season)) {
        activeSeasons.delete(season);
        document.querySelector(`[data-season="${season}"]`).classList.remove('active');
      } else {
        activeSeasons.add(season);
        document.querySelector(`[data-season="${season}"]`).classList.add('active');
      }
      
      updateChart();
      
      // Visual feedback
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
}

function updateChart() {
  chart.data.datasets = generateDatasets();
  chart.update('active');
}

// Add some interactive enhancements
function highlightSeason(season) {
  chart.data.datasets.forEach(dataset => {
    if (dataset.season === season) {
      dataset.borderWidth = 4;
      dataset.pointRadius = 6;
    } else {
      dataset.borderWidth = 2;
      dataset.pointRadius = 4;
    }
  });
  chart.update();
}

// Add hover effects for better interactivity
document.addEventListener('DOMContentLoaded', function() {
  const summaryCards = document.querySelectorAll('.summary-card');
  
  summaryCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const season = this.classList[1].split('-')[1];
      if (activeSeasons.has(season)) {
        highlightSeason(season);
      }
    });
    
    card.addEventListener('mouseleave', function() {
      // Reset all line widths
      chart.data.datasets.forEach(dataset => {
        dataset.borderWidth = dataset.season === '2025' ? 4 : 2;
        dataset.pointRadius = 4;
      });
      chart.update();
    });
  });
});

// Performance ranking helper function
function getRankingCategory(rank) {
  if (rank <= 10) return 'Elite';
  if (rank <= 20) return 'Average';
  return 'Poor';
}

// Add visual cues for ranking categories
function addRankingLines() {
  // Add horizontal lines for ranking categories
  const eliteZone = {
    type: 'line',
    yMin: 10.5,
    yMax: 10.5,
    borderColor: 'rgba(50, 205, 50, 0.5)',
    borderWidth: 2,
    borderDash: [5, 5],
    label: {
      content: 'Elite Defense Threshold',
      enabled: true
    }
  };
  
  const averageZone = {
    type: 'line',
    yMin: 20.5,
    yMax: 20.5,
    borderColor: 'rgba(255, 165, 0, 0.5)',
    borderWidth: 2,
    borderDash: [5, 5],
    label: {
      content: 'Average Defense Threshold',
      enabled: true
    }
  };
}

// Enhanced Detail Panel Functionality with Scheme Highlighting
function setupDetailPanels() {
  const detailPanels = document.querySelectorAll('.detail-panel');
  
  detailPanels.forEach(panel => {
    const header = panel.querySelector('.detail-header');
    const expandIcon = panel.querySelector('.expand-icon');
    const content = panel.querySelector('.detail-content');
    const season = panel.dataset.season;
    
    header.addEventListener('click', function() {
      const isExpanded = panel.classList.contains('expanded');
      
      if (isExpanded) {
        panel.classList.remove('expanded');
        content.style.display = 'none';
        expandIcon.textContent = '▼';
      } else {
        panel.classList.add('expanded');
        content.style.display = 'block';
        expandIcon.textContent = '▲';
      }
      
      // Toggle season on chart when expanding/collapsing
      if (!isExpanded) {
        if (!activeSeasons.has(season)) {
          activeSeasons.add(season);
          const seasonBtn = document.querySelector(`[data-season="${season}"]`);
          if (seasonBtn) {
            seasonBtn.classList.add('active');
          }
          updateChart();
        }
        highlightSeasonOnChart(season);
        
        // Add scheme success visual feedback
        const schemeData = cowboysData[season].defensive_scheme;
        panel.style.borderColor = getSchemeSuccessColor(schemeData.success_level);
        
        // Log scheme info for educational purposes
        console.log(`${season} Scheme Analysis:`, {
          coordinator: cowboysData[season].defensive_coordinator,
          philosophy: schemeData.philosophy,
          success: schemeData.success_level,
          man_coverage: schemeData.man_coverage_pct + '%',
          zone_coverage: schemeData.zone_coverage_pct + '%',
          final_rank: cowboysData[season].final_rank
        });
      } else {
        // Reset border when collapsed
        panel.style.borderColor = '';
      }
    });
  });
}

// Highlight specific season on chart
function highlightSeasonOnChart(season) {
  chart.data.datasets.forEach(dataset => {
    if (dataset.season === season) {
      dataset.borderWidth = 4;
      dataset.pointRadius = 6;
      dataset.backgroundColor = dataset.borderColor + '40';
    } else {
      dataset.borderWidth = dataset.season === '2025' ? 3 : 2;
      dataset.pointRadius = 4;
      dataset.backgroundColor = dataset.borderColor + '20';
    }
  });
  chart.update('none');
  
  // Reset highlight after 3 seconds
  setTimeout(() => {
    resetChartHighlights();
  }, 3000);
}

// Reset chart highlights
function resetChartHighlights() {
  chart.data.datasets.forEach(dataset => {
    dataset.borderWidth = dataset.season === '2025' ? 3 : 2;
    dataset.pointRadius = 4;
    dataset.backgroundColor = dataset.borderColor + '20';
  });
  chart.update('none');
}

// Enhanced chart click functionality
function onChartClick(event, elements) {
  if (elements.length > 0) {
    const datasetIndex = elements[0].datasetIndex;
    const season = chart.data.datasets[datasetIndex].season;
    
    // Find and expand the corresponding detail panel
    const detailPanel = document.querySelector(`.detail-panel[data-season="${season}"]`);
    if (detailPanel && !detailPanel.classList.contains('expanded')) {
      detailPanel.querySelector('.detail-header').click();
      
      // Scroll to the detail panel
      setTimeout(() => {
        detailPanel.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }, 300);
    }
  }
}

// Add click handler to chart
function initializeChart() {
  const ctx = document.getElementById('defensiveChart').getContext('2d');
  
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      datasets: generateDatasets()
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      onClick: onChartClick,
      scales: {
        x: {
          type: 'linear',
          position: 'bottom',
          min: 1,
          max: 17,
          ticks: {
            stepSize: 1,
            callback: function(value) {
              return 'Week ' + value;
            }
          },
          title: {
            display: true,
            text: 'NFL Week',
            font: {
              size: 14,
              weight: 'bold'
            }
          },
          grid: {
            display: true,
            color: 'rgba(0, 0, 0, 0.1)'
          }
        },
        y: {
          reverse: true,
          min: 1,
          max: 32,
          ticks: {
            stepSize: 2,
            callback: function(value) {
              return '#' + value;
            }
          },
          title: {
            display: true,
            text: 'Defensive Ranking (1 = Best, 32 = Worst)',
            font: {
              size: 14,
              weight: 'bold'
            }
          },
          grid: {
            display: true,
            color: 'rgba(0, 0, 0, 0.1)'
          }
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            generateLabels: function(chart) {
              const original = Chart.defaults.plugins.legend.labels.generateLabels;
              const labels = original.call(this, chart);
              
              // Prevent strikethrough by always setting hidden to false for display
              labels.forEach(label => {
                label.hidden = false;
                label.textDecoration = 'none';
              });
              
              // Customize label text to include final ranking
              labels.forEach((label, index) => {
                const dataset = chart.data.datasets[index];
                if (dataset && dataset.season && cowboysData[dataset.season]) {
                  label.text = `${dataset.season} (Final: #${cowboysData[dataset.season].final_rank})`;
                }
              });
              
              return labels;
            },
            usePointStyle: true,
            padding: 20,
            font: {
              size: 13,
              weight: 'normal'
            }
          },
          // Custom onClick handler that hides/shows datasets without affecting legend display
          onClick: function(e, legendItem, legend) {
            const index = legendItem.datasetIndex;
            const ci = legend.chart;
            
            if (ci.isDatasetVisible(index)) {
              ci.hide(index);
            } else {
              ci.show(index);
            }
            
            // Update chart without affecting legend display
            ci.update('none');
          }
        },
        tooltip: {
          mode: 'point',
          intersect: false,
          callbacks: {
            title: function(context) {
              const datasetIndex = context[0].datasetIndex;
              const season = chart.data.datasets[datasetIndex].season;
              return `${season} Season - Week ${context[0].parsed.x}`;
            },
            label: function(context) {
              return `Defensive Rank: #${context.parsed.y}`;
            },
            afterLabel: function(context) {
              const datasetIndex = context.datasetIndex;
              const season = chart.data.datasets[datasetIndex].season;
              const seasonData = cowboysData[season];
              return [
                seasonData.season_note,
                `DC: ${seasonData.defensive_coordinator}`,
                'Click chart line for detailed analysis'
              ];
            }
          },
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          titleColor: '#fff',
          bodyColor: '#fff',
          borderColor: '#041E42',
          borderWidth: 2
        }
      },
      interaction: {
        mode: 'point',
        intersect: false
      },
      elements: {
        point: {
          radius: 4,
          hoverRadius: 8
        },
        line: {
          tension: 0.2
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
      }
    }
  });
  
  // Force remove any strikethrough styling after chart creation
  setTimeout(() => {
    removeStrikethroughFromLegend();
  }, 100);
}

// Function to remove strikethrough from chart legend
function removeStrikethroughFromLegend() {
  const legendItems = document.querySelectorAll('.chart-container *');
  legendItems.forEach(item => {
    if (item.style) {
      item.style.textDecoration = 'none';
      item.style.textDecorationLine = 'none';
    }
  });
}

// Initialize Scheme Comparison Charts
function initializeSchemeCharts() {
  initializeCoverageChart();
  initializeSuccessChart();
}

// Coverage Philosophy Chart
function initializeCoverageChart() {
  const ctx = document.getElementById('coverageChart').getContext('2d');
  
  const seasons = Object.keys(cowboysData);
  const manCoverageData = seasons.map(season => cowboysData[season].defensive_scheme.man_coverage_pct);
  const zoneCoverageData = seasons.map(season => cowboysData[season].defensive_scheme.zone_coverage_pct);
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: seasons,
      datasets: [
        {
          label: 'Man Coverage %',
          data: manCoverageData,
          backgroundColor: '#1FB8CD',
          borderColor: '#041E42',
          borderWidth: 1
        },
        {
          label: 'Zone Coverage %',
          data: zoneCoverageData,
          backgroundColor: '#FFC185',
          borderColor: '#041E42',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: function(value) {
              return value + '%';
            }
          },
          title: {
            display: true,
            text: 'Coverage Percentage'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Season'
          }
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'top'
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + '%';
            },
            afterLabel: function(context) {
              const season = context.label;
              const coordinator = cowboysData[season].defensive_coordinator;
              return 'DC: ' + coordinator;
            }
          }
        }
      }
    }
  });
}

// Scheme Success Chart
function initializeSuccessChart() {
  const ctx = document.getElementById('successChart').getContext('2d');
  
  const seasons = Object.keys(cowboysData);
  const rankingData = seasons.map(season => cowboysData[season].final_rank);
  const coordinators = seasons.map(season => cowboysData[season].defensive_coordinator);
  
  // Color code by scheme success
  const backgroundColors = seasons.map(season => {
    const success = cowboysData[season].defensive_scheme.success_level;
    switch(success) {
      case 'successful': return '#32CD32';
      case 'failed': return '#DC143C';
      case 'average': return '#FFA500';
      default: return '#1FB8CD';
    }
  });
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: seasons,
      datasets: [
        {
          label: 'Final Defensive Ranking',
          data: rankingData,
          backgroundColor: backgroundColors,
          borderColor: '#041E42',
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          reverse: true,
          min: 1,
          max: 32,
          ticks: {
            callback: function(value) {
              return '#' + value;
            }
          },
          title: {
            display: true,
            text: 'Final Defensive Ranking (Lower = Better)'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Season'
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return 'Final Rank: #' + context.parsed.y;
            },
            afterLabel: function(context) {
              const season = context.label;
              const data = cowboysData[season];
              const success = data.defensive_scheme.success_level.toUpperCase();
              return [
                'DC: ' + data.defensive_coordinator,
                'Scheme: ' + success + ' SCHEME',
                'Philosophy: ' + data.defensive_scheme.philosophy
              ];
            }
          }
        }
      }
    }
  });
}

// Enhanced Tooltip System
function setupTooltips() {
  const tooltips = document.querySelectorAll('.tooltip');
  const tooltipPopup = document.getElementById('tooltip');
  
  tooltips.forEach(tooltip => {
    tooltip.addEventListener('mouseenter', function(e) {
      const title = this.getAttribute('title');
      if (title) {
        tooltipPopup.textContent = title;
        tooltipPopup.style.display = 'block';
        
        // Position tooltip
        const rect = this.getBoundingClientRect();
        tooltipPopup.style.left = rect.left + 'px';
        tooltipPopup.style.top = (rect.top - tooltipPopup.offsetHeight - 5) + 'px';
        
        // Remove title to prevent browser tooltip
        this.removeAttribute('title');
        this.dataset.originalTitle = title;
      }
    });
    
    tooltip.addEventListener('mouseleave', function() {
      tooltipPopup.style.display = 'none';
      
      // Restore original title
      if (this.dataset.originalTitle) {
        this.setAttribute('title', this.dataset.originalTitle);
        delete this.dataset.originalTitle;
      }
    });
    
    tooltip.addEventListener('mousemove', function(e) {
      if (tooltipPopup.style.display === 'block') {
        tooltipPopup.style.left = e.pageX + 10 + 'px';
        tooltipPopup.style.top = e.pageY - tooltipPopup.offsetHeight - 5 + 'px';
      }
    });
  });
}

// Enhanced scheme analysis functions
function getSchemeSuccessColor(successLevel) {
  switch(successLevel) {
    case 'successful': return '#32CD32';
    case 'failed': return '#DC143C';
    case 'average': return '#FFA500';
    default: return '#1FB8CD';
  }
}

function analyzeSchemeCorrelation() {
  const seasons = Object.keys(cowboysData);
  const analysis = {
    man_heavy_success: [],
    zone_heavy_success: [],
    complexity_impact: [],
    coordinator_tenure: {}
  };
  
  seasons.forEach(season => {
    const data = cowboysData[season];
    const scheme = data.defensive_scheme;
    
    // Analyze man vs zone success
    if (scheme.man_coverage_pct > 30) {
      analysis.man_heavy_success.push({
        season,
        rank: data.final_rank,
        success: scheme.success_level
      });
    } else {
      analysis.zone_heavy_success.push({
        season,
        rank: data.final_rank,
        success: scheme.success_level
      });
    }
    
    // Track coordinator tenure
    const coordinator = data.defensive_coordinator;
    if (!analysis.coordinator_tenure[coordinator]) {
      analysis.coordinator_tenure[coordinator] = [];
    }
    analysis.coordinator_tenure[coordinator].push({
      season,
      rank: data.final_rank,
      success: scheme.success_level
    });
  });
  
  return analysis;
}

console.log('Dallas Cowboys Defensive Rankings App Loaded');
console.log('Data spans 2020-2025 seasons with', Object.keys(cowboysData).length, 'seasons of enhanced data');
console.log('Features: Interactive detail panels, coordinator info, player ratings, defensive scheme analysis');
console.log('Scheme Analysis:', analyzeSchemeCorrelation());